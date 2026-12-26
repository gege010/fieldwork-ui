import type { Children } from "./types.js";
export function Header({ brand, children }: Children & { brand: string }) {
  return (
    <header className="ul-row ul-line">
      <strong>{brand}</strong>
      <nav className="ul-links">{children}</nav>
    </header>
  );
}
