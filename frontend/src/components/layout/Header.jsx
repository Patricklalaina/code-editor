import Logo from "./Logo";

/** Top bar: the logo on the left, a short tagline on the right (hidden on phones). */
export default function Header() {
  return (
    <header className="flex items-center justify-between">
      <Logo />
      <p className="hidden text-sm text-muted sm:block">
        Exécutez du code · Publiez sur IPFS
      </p>
    </header>
  );
}
