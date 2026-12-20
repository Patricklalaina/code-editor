"""Registry of the languages the runner can execute.

To support a new language, add a `Language` entry to `_CANDIDATES`.
It is exposed automatically as long as its interpreter is installed.
"""
import re
import shutil
import subprocess
import sys
from dataclasses import dataclass
from functools import lru_cache


@dataclass(frozen=True)
class Language:
    """A language the runner knows how to execute."""

    id: str  # identifier used by the API and the frontend (e.g. "python")
    label: str  # human-friendly name shown in the selector
    filename: str  # name given to the snippet inside its sandbox directory
    command: tuple[str, ...]  # interpreter + flags; the filename is appended


_CANDIDATES: tuple[Language, ...] = (
    # `-I` = isolated mode: ignores user site-packages and PYTHON* env vars.
    Language("python", "Python", "main.py", (sys.executable, "-I")),
    Language("javascript", "JavaScript", "main.js", ("node",)),
)


def available_languages() -> list[Language]:
    """Languages whose interpreter is actually installed on this machine."""
    return [lang for lang in _CANDIDATES if shutil.which(lang.command[0])]


def get_language(language_id: str) -> Language | None:
    """Look up an available language by id (None if unknown/not installed)."""
    return next((l for l in available_languages() if l.id == language_id), None)


@lru_cache(maxsize=None)
def version_of(language: Language) -> str:
    """Interpreter version such as "3.12.3" ("" if it cannot be detected).

    Cached: the version cannot change while the server is running.
    """
    try:
        result = subprocess.run(
            [language.command[0], "--version"],
            capture_output=True,
            text=True,
            timeout=3,
        )
    except (OSError, subprocess.SubprocessError):
        return ""
    match = re.search(r"\d+(?:\.\d+)+", result.stdout + result.stderr)
    return match.group(0) if match else ""
