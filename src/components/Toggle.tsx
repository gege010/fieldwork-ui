import { useState } from "react";
import type { Children } from "./types.js";
/** A button that stays on. Give `label` when the content is only an icon. */
export function Toggle({
  children,
  label,
  defaultPressed = false,
  onChange,
}: Children & {
  label?: string;
  defaultPressed?: boolean;
  onChange?: (on: boolean) => void;
}) {
  const [on, set] = useState(defaultPressed);
  return (
    <button
      type="button"
      className="ul-toggle"
      aria-pressed={on}
      aria-label={label}
      onClick={() => {
        set(!on);
        onChange?.(!on);
      }}
    >
      {children}
    </button>
  );
}
