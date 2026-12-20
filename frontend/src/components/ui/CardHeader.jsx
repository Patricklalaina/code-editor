/**
 * Header row of a Card: optional icon, title, optional subtitle, and a slot
 * on the right (`children`) for badges or actions.
 */
export default function CardHeader({ title, subtitle, icon, children }) {
  return (
    <header className="flex items-center gap-3 border-b border-line px-5 py-3.5">
      {icon}
      <div className="flex-1">
        <h2 className="text-sm font-bold">{title}</h2>
        {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
      </div>
      {children}
    </header>
  );
}
