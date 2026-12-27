import { useState } from "react";
import type { Children, Tone } from "./types.js";
/** A notice about the whole site or account, above the header. */
export function Banner({
  children,
  tone = "neutral",
  action,
  dismiss,
  onDismiss,
}: Children & {
  tone?: Tone;
  action?: { text: string; href: string };
  /** Label of the close button. Leave out when the notice must stay. */
  dismiss?: string;
  onDismiss?: () => void;
}) {
  const [open, set] = useState(true);
  return (
    <aside
      className="ul-banner"
      data-tone={tone}
      aria-label="Notice"
      hidden={!open}
    >
      <p>
        {children} {action && <a href={action.href}>{action.text}</a>}
      </p>
      {dismiss && (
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
      )}
    </aside>
  );
}
