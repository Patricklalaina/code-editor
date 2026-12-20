import { Check, Copy } from "lucide-react";
import { useCopy } from "../../hooks/useCopy";

/** Icon button that copies `value`; shows a check mark for a moment. */
export default function CopyButton({ value }) {
  const [copied, copy] = useCopy(value);
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copier"
      className="text-muted transition hover:text-ink"
    >
      <Icon size={16} />
    </button>
  );
}
