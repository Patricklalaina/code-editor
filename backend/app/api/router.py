"""Aggregates every route module under the `/api` prefix."""
from fastapi import APIRouter

from app.api.routes import health, ipfs, languages, run

api_router = APIRouter(prefix="/api")
api_router.include_router(health.router, tags=["health"])
api_router.include_router(languages.router, tags=["languages"])
api_router.include_router(run.router, tags=["run"])
api_router.include_router(ipfs.router, prefix="/ipfs", tags=["ipfs"])
