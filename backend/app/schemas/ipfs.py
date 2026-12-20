"""Schemas for the IPFS publishing endpoint."""
from pydantic import BaseModel, Field

from app.core.config import settings


class PublishRequest(BaseModel):
    """A finished run to store on IPFS."""

    language: str
    code: str = Field(max_length=settings.max_code_chars)
    output: str = Field(max_length=settings.max_output_chars * 2)


class PublishResponse(BaseModel):
    """Where the published document can be found."""

    cid: str  # content identifier: the document's permanent address
    size: int  # size of the published document, in bytes
    pinned: bool  # True when the node keeps the content (no garbage collection)
    gateway_url: str  # shareable HTTP link to the content
