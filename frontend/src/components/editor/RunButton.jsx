import { Loader2, Play } from "lucide-react";

/** Primary action. Disabled with a spinner while a run is in progress. */
export default function RunButton({ running, onRun }) {
  const Icon = running ? Loader2 : Play;
  return (
    <button
      type="button"
      onClick={onRun}
      disabled={running}
      className="flex items-center gap-2 rounded-xl bg-run px-5 py-2 text-sm font-bold text-black transition hover:brightness-110 disabled:opacity-60"
    >
      <Icon size={16} className={running ? "animate-spin" : "fill-current"} />
      {running ? "Exécution…" : "Run"}
    </button>
  );
}
