"""IPFS publishing through the RPC API of a local Kubo node.

Docs: https://docs.ipfs.tech/reference/kubo/rpc/#api-v0-add
"""
import json

import httpx

from app.core.config import settings


class IpfsUnavailableError(RuntimeError):
    """The IPFS node is unreachable or rejected the request."""


async def add_json(document: dict) -> tuple[str, int]:
    """Store `document` on IPFS (pinned) and return `(cid, size_in_bytes)`.

    The JSON is serialised deterministically (sorted keys), so publishing the
    same run twice yields the same CID: that is the point of content addressing.
    """
    payload = json.dumps(document, ensure_ascii=False, indent=2, sort_keys=True)
    data = payload.encode("utf-8")
    try:
        async with httpx.AsyncClient(base_url=settings.ipfs_api_url, timeout=15.0) as client:
            response = await client.post(
                "/api/v0/add",
                # pin=true keeps the content; cid-version=1 gives "bafy…" CIDs.
                params={"pin": "true", "cid-version": 1},
                files={"file": ("run.json", data, "application/json")},
            )
            response.raise_for_status()
    except httpx.HTTPError as exc:
        raise IpfsUnavailableError(str(exc)) from exc
    return response.json()["Hash"], len(data)


def gateway_url(cid: str) -> str:
    """Public HTTP link for a CID, served by the configured gateway."""
    return f"{settings.ipfs_gateway_url.rstrip('/')}/ipfs/{cid}"
