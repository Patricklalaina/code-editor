import { ChevronDown } from "lucide-react";

/** Native <select> (accessible out of the box) styled like the design. */
export default function LanguageSelect({ languages, value, onChange }) {
  // Fallback keeps the control usable while the language list is loading.
  const options = languages.length ? languages : [{ id: value, label: value }];
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Langage"
        className="appearance-none rounded-xl border border-line bg-field py-2 pl-4 pr-10 text-sm font-semibold outline-none focus:border-accent"
      >
        {options.map(({ id, label, version }) => (
          <option key={id} value={id}>
            {label} {version}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
    </div>
  );
}
