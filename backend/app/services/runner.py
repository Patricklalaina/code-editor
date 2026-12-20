"""Code execution: runs a snippet in a throw-away, resource-limited subprocess.

Safeguards applied to every run:
  * a private temporary directory, deleted afterwards;
  * a minimal environment (no API keys / secrets leak into user code);
  * a wall-clock timeout (the whole process group is killed);
  * CPU-time and written-file-size limits (POSIX `setrlimit`);
  * output redirected to size-capped files instead of unbounded memory pipes;
  * a cap on how many snippets run at the same time.

IMPORTANT: this is process-level isolation, NOT a full sandbox. Before exposing
the service to untrusted users, run it inside a container / gVisor / Firecracker
(or delegate to a dedicated engine such as Judge0) with no network access.
"""
import asyncio
import os
import signal
import tempfile
import time
from dataclasses import dataclass
from pathlib import Path

try:  # `resource` only exists on POSIX; limits are skipped elsewhere.
    import resource
except ImportError:  # pragma: no cover
    resource = None

from app.core.config import settings
from app.services.languages import Language

_MAX_FILE_BYTES = 1_000_000  # a snippet cannot write more than ~1 MB to disk
_slots = asyncio.Semaphore(settings.max_concurrent_runs)


@dataclass(frozen=True)
class RunResult:
    """Everything we learned from one execution."""

    stdout: str
    stderr: str
    exit_code: int
    duration_ms: int
    timed_out: bool


async def run_code(language: Language, code: str) -> RunResult:
    """Execute `code` and return its output; never raises for user errors."""
    with tempfile.TemporaryDirectory(prefix="pad-") as tmp:
        workdir = Path(tmp)
        (workdir / language.filename).write_text(code, encoding="utf-8")
        async with _slots:  # queue here when too many runs are in flight
            return await _execute(language, workdir)


async def _execute(language: Language, workdir: Path) -> RunResult:
    """Spawn the interpreter, wait for it, and collect its output files."""
    started = time.monotonic()
    out_path, err_path = workdir / "stdout.txt", workdir / "stderr.txt"
    with out_path.open("wb") as out, err_path.open("wb") as err:
        proc = await asyncio.create_subprocess_exec(
            *language.command,
            language.filename,
            cwd=workdir,
            env=_safe_env(),
            stdin=asyncio.subprocess.DEVNULL,
            stdout=out,
            stderr=err,
            start_new_session=True,  # own process group, so we can kill children
            preexec_fn=_limit_resources if resource else None,
        )
        timed_out = await _wait(proc)
    return RunResult(
        stdout=_read_clipped(out_path, hide=workdir),
        stderr=_read_clipped(err_path, hide=workdir),
        exit_code=proc.returncode,
        duration_ms=int((time.monotonic() - started) * 1000),
        timed_out=timed_out,
    )


async def _wait(proc: asyncio.subprocess.Process) -> bool:
    """Wait for the process; on timeout kill its whole group. True = timed out."""
    try:
        await asyncio.wait_for(proc.wait(), timeout=settings.run_timeout_seconds)
        return False
    except TimeoutError:  # asyncio.TimeoutError is this same class since 3.11
        if hasattr(os, "killpg"):
            os.killpg(proc.pid, signal.SIGKILL)  # pid == pgid (new session)
        else:  # pragma: no cover (Windows)
            proc.kill()
        await proc.wait()
        return True


def _limit_resources() -> None:
    """Runs in the child just before exec: cap CPU time and file size."""
    cpu_seconds = settings.run_timeout_seconds + 1
    resource.setrlimit(resource.RLIMIT_CPU, (cpu_seconds, cpu_seconds))
    resource.setrlimit(resource.RLIMIT_FSIZE, (_MAX_FILE_BYTES, _MAX_FILE_BYTES))


def _safe_env() -> dict[str, str]:
    """Minimal environment for user code: just enough to find interpreters."""
    return {
        "PATH": os.environ.get("PATH", ""),
        "LANG": "C.UTF-8",
        "PYTHONIOENCODING": "utf-8",
    }


def _read_clipped(path: Path, hide: Path) -> str:
    """Read an output file, keeping at most `max_output_chars` characters.

    The sandbox directory is removed from tracebacks ("/tmp/pad-x/main.py"
    becomes "main.py") so the server's layout is not disclosed to clients.
    """
    limit = settings.max_output_chars
    with path.open("rb") as handle:
        raw = handle.read(limit * 4 + 1)  # UTF-8 uses up to 4 bytes per char
    text = raw.decode("utf-8", errors="replace").replace(f"{hide}/", "")
    if len(text) > limit:
        return text[:limit] + "\n… (sortie tronquée)"
    return text
