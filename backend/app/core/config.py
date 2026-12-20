"""Application settings, loaded from environment variables or a `.env` file.

Every setting has a safe default so the app starts with zero configuration.
Override any of them by exporting the upper-case variable (see `.env.example`).
"""
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Typed, validated configuration (pydantic fails fast on bad values)."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # --- HTTP -------------------------------------------------------------
    # Browser origins allowed by CORS (the Vite dev server by default).
    cors_origins: list[str] = ["http://localhost:5173"]

    # --- Code execution limits -------------------------------------------
    run_timeout_seconds: int = 5  # wall-clock limit per snippet
    max_code_chars: int = 20_000  # largest snippet accepted
    max_output_chars: int = 10_000  # output returned to the client (clipped)
    max_concurrent_runs: int = 4  # snippets executing at the same time

    # --- IPFS -------------------------------------------------------------
    ipfs_api_url: str = "http://127.0.0.1:5001"  # Kubo RPC API (private!)
    ipfs_gateway_url: str = "https://ipfs.io"  # public gateway for links


# Single shared instance, imported wherever settings are needed.
settings = Settings()
