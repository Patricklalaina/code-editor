"""Code execution endpoint."""
from dataclasses import asdict

from fastapi import APIRouter, HTTPException

from app.schemas.run import RunRequest, RunResponse
from app.services.languages import get_language
from app.services.runner import run_code

router = APIRouter()


@router.post("/run", response_model=RunResponse)
async def run(payload: RunRequest) -> RunResponse:
    """Execute a snippet and return its output.

    A program that crashes or times out still answers 200: the failure is
    described by `exit_code`, `stderr` and `timed_out`.
    """
    language = get_language(payload.language)
    if language is None:
        raise HTTPException(400, f"Langage non supporté : {payload.language}")
    result = await run_code(language, payload.code)
    return RunResponse(**asdict(result))
