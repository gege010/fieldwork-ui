import type { Children } from "./types.js";
/** Joins related buttons, inputs or an ActionMenu into one control. */
export function ButtonGroup({ label, children }: Children & { label: string }) {
  return (
    <div className="ul-group" role="group" aria-label={label}>
      {children}
    </div>
  );
}
