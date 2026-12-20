import { useState } from "react";

/**
 * Copies `text` to the clipboard and exposes a short-lived `copied` flag,
 * used to flash a "copied" confirmation in the UI.
 * @returns {[boolean, () => Promise<void>]}
 */
export function useCopy(text, resetMs = 1500) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), resetMs);
  }

  return [copied, copy];
}
