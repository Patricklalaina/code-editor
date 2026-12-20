const TONES = { muted: "text-muted", error: "text-red-400" };

/** Padded status line for empty / loading / error states inside a Card. */
export default function Message({ tone = "muted", children }) {
  return <p className={`p-5 text-sm ${TONES[tone]}`}>{children}</p>;
}
