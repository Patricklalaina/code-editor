"""Tests for POST /api/run (these really spawn a Python subprocess)."""


def run(client, code, language="python"):
    return client.post("/api/run", json={"language": language, "code": code})


def test_prints_output(client):
    body = run(client, "print('bonjour')").json()
    assert body["stdout"] == "bonjour\n"
    assert body["exit_code"] == 0
    assert body["timed_out"] is False


def test_reports_errors_without_failing_the_request(client):
    response = run(client, "raise ValueError('boom')")
    body = response.json()
    assert response.status_code == 200  # the *program* failed, not the API
    assert body["exit_code"] != 0
    assert "ValueError: boom" in body["stderr"]


def test_hides_the_server_temp_directory(client):
    body = run(client, "raise ValueError('boom')").json()
    assert "/pad-" not in body["stderr"]
    assert 'File "main.py"' in body["stderr"]


def test_kills_infinite_loops(client):
    body = run(client, "while True: pass").json()
    assert body["timed_out"] is True


def test_does_not_leak_server_secrets(client, monkeypatch):
    monkeypatch.setenv("SUPER_SECRET", "hunter2")
    body = run(client, "import os; print(os.environ.get('SUPER_SECRET'))").json()
    assert body["stdout"].strip() == "None"


def test_rejects_unknown_language(client):
    assert run(client, "print(1)", language="cobol").status_code == 400


def test_rejects_empty_code(client):
    assert run(client, "").status_code == 422  # pydantic validation
