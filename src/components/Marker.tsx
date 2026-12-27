import type { Children } from "./types.js";
/** A quiet line in a conversation: a date, a handover, or work in progress. */
export function Marker({
  children,
  busy = false,
}: Children & { busy?: boolean }) {
  return (
    <p
      className="ul-marker"
      role={busy ? "status" : undefined}
      data-busy={busy || undefined}
    >
      <span>{children}</span>
    </p>
  );
}
