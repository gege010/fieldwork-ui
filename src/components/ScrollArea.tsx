import type { Children } from "./types.js";
/** A bounded region that scrolls, reachable by keyboard, with shadows where more content waits. */
export function ScrollArea({
  label,
  height = "16rem",
  children,
}: Children & { label: string; height?: string }) {
  return (
    <div
      className="ul-scroll"
      role="region"
      aria-label={label}
      tabIndex={0}
      style={{ maxHeight: height }}
    >
      {children}
    </div>
  );
}
