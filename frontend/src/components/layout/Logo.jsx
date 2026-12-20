/** Product mark: indigo square with a code glyph, followed by the name. */
export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-8 place-items-center rounded-lg bg-accent font-mono text-xs font-bold text-white">
        {"</>"}
      </span>
      <span className="text-lg font-bold">IPFS Pad</span>
    </div>
  );
}
