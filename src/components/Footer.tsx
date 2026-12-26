import type { Children } from "./types.js";
export function Footer({ credit, children }: Children & { credit: string }) {
  return (
    <footer className="ul-row ul-line">
      <small>{credit}</small>
      <div className="ul-links">{children}</div>
    </footer>
  );
}
