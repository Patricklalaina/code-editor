// Color recipes per tone (flat colors, soft tinted background).
const TONES = {
  ok: "border-run/35 bg-run/10 text-ok",
  error: "border-red-500/35 bg-red-500/10 text-red-400",
};

/** Small status pill, e.g. "✓ 0.12 s" or "Pinned". */
export default function Badge({ tone = "ok", children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
