/** Rounded dark surface shared by the editor, output and IPFS panels. */
export default function Card({ className = "", children }) {
  return (
    <section className={`rounded-2xl border border-line bg-card ${className}`}>
      {children}
    </section>
  );
}
