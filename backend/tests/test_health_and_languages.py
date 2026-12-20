"""Smoke tests for the lightweight read-only endpoints."""


def test_health(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_languages_include_python(client):
    response = client.get("/api/languages")
    assert response.status_code == 200
    python = next(lang for lang in response.json() if lang["id"] == "python")
    assert python["label"] == "Python"
    assert python["version"]  # e.g. "3.12.3"
