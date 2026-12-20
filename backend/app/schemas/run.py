"""Schemas for the language list and the code-execution endpoint."""
from pydantic import BaseModel, Field

from app.core.config import settings


class LanguageInfo(BaseModel):
    """A language the server can run, as shown in the frontend selector."""

    id: str = Field(examples=["python"])
    label: str = Field(examples=["Python"])
    version: str = Field(examples=["3.12.3"])


class RunRequest(BaseModel):
    """Snippet to execute."""

    language: str = Field(examples=["python"])
    code: str = Field(min_length=1, max_length=settings.max_code_chars)


class RunResponse(BaseModel):
    """Outcome of an execution (a failing program is still a valid response)."""

    stdout: str
    stderr: str
    exit_code: int  # negative values = killed by a signal (e.g. -9 on timeout)
    duration_ms: int
    timed_out: bool
