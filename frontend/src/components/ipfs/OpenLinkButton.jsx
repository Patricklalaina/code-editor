import { ExternalLink } from "lucide-react";

/** Outlined link that opens the published content in a new tab. */
export default function OpenLinkButton({ url }) {
  return (
    // noopener/noreferrer: the opened page gets no access to this tab.
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 rounded-xl border border-line py-2.5 text-sm font-semibold transition hover:bg-field"
    >
      Ouvrir <ExternalLink size={14} />
    </a>
  );
}
