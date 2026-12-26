import { useState } from "react";
import type { Children, Tone } from "./types.js";
export function Toast({
  title,
  children,
  tone = "neutral",
  dismiss = "Dismiss",
  onDismiss,
}: Children & {
  title: string;
  tone?: Tone;
  dismiss?: string;
  onDismiss?: () => void;
}) {
  const [open, set] = useState(true);
  return (
    <div
      className="ul-toast"
      data-tone={tone}
      role="status"
      aria-live="polite"
      hidden={!open}
    >
      <div>
        <strong>{title}</strong>
        <div>{children}</div>
      </div>
      <button
        type="button"
        className="ul-button"
        data-variant="quiet"
        onClick={() => {
          set(false);
          onDismiss?.();
        }}
      >
        {dismiss}
      </button>
    </div>
  );
}
