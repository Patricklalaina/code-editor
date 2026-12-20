/** Program output: stdout in white, stderr in red, then a one-line verdict. */
export default function RunLog({ result }) {
  const { stdout, stderr, exit_code, timed_out } = result;
  const success = exit_code === 0 && !timed_out;
  const verdict = timed_out
    ? "✕ Interrompu : temps limite dépassé"
    : `${success ? "✓" : "✕"} Terminé · code de sortie ${exit_code}`;
  return (
    <div className="min-h-40 p-5 font-mono text-sm">
      {stdout && <pre className="whitespace-pre-wrap text-ink">{stdout}</pre>}
      {stderr && <pre className="whitespace-pre-wrap text-red-400">{stderr}</pre>}
      <p className={`mt-4 font-sans text-xs ${success ? "text-ok" : "text-red-400"}`}>{verdict}</p>
    </div>
  );
}
