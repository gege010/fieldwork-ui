import { useState } from "react";
import type { Children } from "./types.js";
/** A preview behind a link. The link must lead to the same information. */
export function HoverCard({
  href,
  text,
  align = "start",
  children,
}: Children & { href: string; text: string; align?: "start" | "end" }) {
  const [hidden, hide] = useState(false);
  return (
    <span
      className="ul-hover"
      data-align={align}
      data-dismissed={hidden || undefined}
      onKeyDown={(e) => e.key === "Escape" && hide(true)}
      onMouseLeave={() => hide(false)}
      onBlur={() => hide(false)}
    >
      <a href={href}>{text}</a>
      <span className="ul-hover-card">{children}</span>
    </span>
  );
}
