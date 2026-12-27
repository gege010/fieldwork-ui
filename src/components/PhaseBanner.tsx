import type { Children } from "./types.js";
import { Badge } from "./Badge.js";
export function PhaseBanner({
  phase,
  href,
  link,
  children,
}: Children & { phase: string; href: string; link: string }) {
  return (
    <aside className="ul-row">
      <Badge>{phase}</Badge>
      <span>{children}</span>
      <a href={href}>{link}</a>
    </aside>
  );
}
