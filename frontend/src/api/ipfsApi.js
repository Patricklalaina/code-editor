import { http } from "./http";

/**
 * Pins a finished run on IPFS (backend: /api/ipfs/publish).
 * @param {{ language: string, code: string, output: string }} run
 * @returns {Promise<{ cid: string, size: number, pinned: boolean, gateway_url: string }>}
 */
export const publishRun = (run) => http("/ipfs/publish", { method: "POST", body: run });
