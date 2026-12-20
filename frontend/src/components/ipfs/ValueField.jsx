import { shorten } from "../../utils/shorten";

/** Labelled read-only field for long identifiers; `children` = trailing action. */
export default function ValueField({ label, value, children }) {
  return (
    <div>
      <p className="mb-1.5 text-[11px] font-semibold tracking-widest text-muted">{label}</p>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-field px-3.5 py-3">
        {/* Shortened for layout; the full value stays in the tooltip. */}
        <code title={value} className="flex-1 truncate font-mono text-xs text-sky-300">
          {shorten(value)}
        </code>
        {children}
      </div>
    </div>
  );
}
