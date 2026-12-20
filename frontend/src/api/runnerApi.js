import { http } from "./http";

// Calls related to code execution (backend: /api/languages and /api/run).

/** Languages the server can run: [{ id, label, version }]. */
export const fetchLanguages = () => http("/languages");

/** Executes a snippet: { stdout, stderr, exit_code, duration_ms, timed_out }. */
export const runCode = (language, code) =>
  http("/run", { method: "POST", body: { language, code } });
