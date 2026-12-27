import type { CSSProperties, ReactNode as Node } from "react";
/** A tilted paper label or a round stamp for a date, price or short note. */
export function Sticker({
  children,
  variant = "label",
  tilt = -3,
}: {
  children: Node;
  variant?: "label" | "stamp";
  tilt?: number;
}) {
  return (
    <span
      className="ul-sticker"
      data-variant={variant}
      style={{ "--ul-tilt": `${tilt}deg` } as CSSProperties}
    >
      {children}
    </span>
  );
}
