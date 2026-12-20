"""Liveness probe, handy for load balancers and uptime checks."""
from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def health() -> dict[str, str]:
    """Return `ok` as long as the process is able to answer requests."""
    return {"status": "ok"}
