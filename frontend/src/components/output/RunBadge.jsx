import Badge from "../ui/Badge";

/** Pill summarising how the run ended: success + duration, timeout or exit code. */
export default function RunBadge({ result }) {
  const { exit_code, duration_ms, timed_out } = result;
  if (timed_out) return <Badge tone="error">⏱ Timeout</Badge>;
  if (exit_code !== 0) return <Badge tone="error">✕ Code {exit_code}</Badge>;
  return <Badge>✓ {(duration_ms / 1000).toFixed(2)} s</Badge>;
}
