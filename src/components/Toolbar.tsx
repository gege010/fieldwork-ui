import { useEffect, useRef } from "react";
import type { Children } from "./types.js";
import { rove } from "./focus.js";
const parts = "button:not(:disabled), a[href], select, summary";
/** One tab stop for a row of controls; arrow keys move inside it. */
export function Toolbar({ label, children }: Children & { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const settle = (current?: Element) => {
    const all = [
      ...(ref.current?.querySelectorAll<HTMLElement>(parts) ?? []),
    ].filter((x) => !x.closest("[role=menu]"));
    const stop =
      all.find((x) => x === current) ??
      all.find((x) => x.tabIndex === 0) ??
      all[0];
    for (const x of all) x.tabIndex = x === stop ? 0 : -1;
  };
  useEffect(() => settle());
  return (
    <div
      className="ul-toolbar"
      role="toolbar"
      aria-label={label}
      ref={ref}
      onFocus={(e) => settle(e.target)}
      onKeyDown={(e) => {
        if (!(e.target as HTMLElement).closest("select, input, [role=menu]"))
          rove(e, parts, "x");
      }}
    >
      {children}
    </div>
  );
}
