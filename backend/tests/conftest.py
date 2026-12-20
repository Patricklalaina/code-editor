"""Shared fixtures. Settings are overridden BEFORE the app is imported."""
import os

os.environ["RUN_TIMEOUT_SECONDS"] = "1"  # keep the timeout test fast

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from app.main import app  # noqa: E402


@pytest.fixture(scope="session")
def client() -> TestClient:
    """HTTP client bound to the in-process app (no server needed)."""
    return TestClient(app)
