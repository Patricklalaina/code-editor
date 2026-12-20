"""Application factory: builds the FastAPI app and wires middleware + routes.

Run it with:  uvicorn app.main:app --reload
Interactive docs are then served at http://localhost:8000/docs
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings


def create_app() -> FastAPI:
    """Build the app (a factory keeps tests and tooling flexible)."""
    app = FastAPI(title="IPFS Pad API", version="1.0.0")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_methods=["GET", "POST"],  # only what the API actually uses
        allow_headers=["Content-Type"],
    )
    app.include_router(api_router)
    return app


app = create_app()
