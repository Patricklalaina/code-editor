// Backend origin. Empty in dev (Vite proxies /api), set VITE_API_URL in production.
const BASE_URL = import.meta.env.VITE_API_URL ?? "";

/**
 * Thin fetch wrapper: sends/receives JSON and turns every failure
 * (network down, 4xx, 5xx) into an Error with a readable French message.
 */
export async function http(path, { method = "GET", body } = {}) {
  const response = await fetch(`${BASE_URL}/api${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  }).catch(() => {
    throw new Error("Serveur injoignable. Le backend est-il démarré ?");
  });

  if (!response.ok) {
    const { detail } = await response.json().catch(() => ({}));
    // FastAPI sends a string for our errors and a list for validation errors.
    throw new Error(typeof detail === "string" ? detail : `Requête invalide (${response.status})`);
  }
  return response.json();
}
