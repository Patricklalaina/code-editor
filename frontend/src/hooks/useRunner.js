import { useState } from "react";
import { runCode } from "../api/runnerApi";
import { publishRun } from "../api/ipfsApi";

const INITIAL = {
  status: "idle", // idle | running | done | error
  result: null, // backend run result
  error: null, // message when the run request itself failed
  ipfs: null, // IPFS publication ({ cid, size, … })
  publishing: false,
  ipfsError: null,
};

/**
 * Runs code on the backend, then pins successful runs on IPFS.
 * A failing IPFS node never hides the run result: it has its own error field.
 */
export function useRunner() {
  const [state, setState] = useState(INITIAL);
  const patch = (changes) => setState((current) => ({ ...current, ...changes }));

  async function run(language, code) {
    setState({ ...INITIAL, status: "running" });
    try {
      const result = await runCode(language, code);
      patch({ status: "done", result });
      // Only successful programs are worth publishing.
      if (result.exit_code === 0) await publish({ language, code, output: result.stdout });
    } catch (err) {
      patch({ status: "error", error: err.message });
    }
  }

  async function publish(run) {
    patch({ publishing: true });
    try {
      patch({ ipfs: await publishRun(run) });
    } catch (err) {
      patch({ ipfsError: err.message });
    } finally {
      patch({ publishing: false });
    }
  }

  return { ...state, run };
}
