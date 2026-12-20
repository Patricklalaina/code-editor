import { useCopy } from "../../hooks/useCopy";

/** Solid button that copies the published link and confirms it. */
export default function CopyLinkButton({ url }) {
  const [copied, copy] = useCopy(url);
  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-xl bg-accent py-2.5 text-sm font-bold text-white transition hover:brightness-110"
    >
      {copied ? "Lien copié ✓" : "Copier le lien"}
    </button>
  );
}
