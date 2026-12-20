"""Tests for POST /api/ipfs/publish (the IPFS node is replaced by a stub)."""
from app.services.ipfs import IpfsUnavailableError

PAYLOAD = {"language": "python", "code": "print(1)", "output": "1\n"}


def test_publish_returns_cid_and_gateway_link(client, monkeypatch):
    async def fake_add_json(document):
        return "bafytestcid", 42

    monkeypatch.setattr("app.api.routes.ipfs.add_json", fake_add_json)
    body = client.post("/api/ipfs/publish", json=PAYLOAD).json()
    assert body["cid"] == "bafytestcid"
    assert body["size"] == 42
    assert body["pinned"] is True
    assert body["gateway_url"].endswith("/ipfs/bafytestcid")


def test_publish_answers_502_when_node_is_down(client, monkeypatch):
    async def broken_add_json(document):
        raise IpfsUnavailableError("connection refused")

    monkeypatch.setattr("app.api.routes.ipfs.add_json", broken_add_json)
    assert client.post("/api/ipfs/publish", json=PAYLOAD).status_code == 502
