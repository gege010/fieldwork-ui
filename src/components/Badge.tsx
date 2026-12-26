import type { Children, Tone } from "./types.js";
export function Badge({
  children,
  tone = "neutral",
}: Children & { tone?: Tone }) {
  return (
    <span className="ul-badge" data-tone={tone}>
      {children}
    </span>
  );
}
