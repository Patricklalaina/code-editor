"""IPFS publishing endpoint."""
from fastapi import APIRouter, HTTPException

from app.schemas.ipfs import PublishRequest, PublishResponse
from app.services.ipfs import IpfsUnavailableError, add_json, gateway_url

router = APIRouter()


@router.post("/publish", response_model=PublishResponse)
async def publish(payload: PublishRequest) -> PublishResponse:
    """Pin a run (code + output) on IPFS and return its CID and gateway link."""
    try:
        cid, size = await add_json(payload.model_dump())
    except IpfsUnavailableError as exc:
        # 502 = our upstream (the IPFS node) failed, not the client's request.
        raise HTTPException(502, "Nœud IPFS injoignable. Est-il démarré ?") from exc
    return PublishResponse(cid=cid, size=size, pinned=True, gateway_url=gateway_url(cid))
