import { useState } from "react";
/** Code to read and copy. With `diff`, lines starting with + or - are marked. */
export function CodeBlock({
  title,
  code,
  diff = false,
  highlight = [],
  copy = "Copy",
  copied = "Copied",
}: {
  title: string;
  code: string;
  diff?: boolean;
  /** Line numbers to emphasise, starting at 1. */
  highlight?: number[];
  copy?: string;
  copied?: string;
}) {
  const [done, set] = useState(false);
  return (
    <figure className="ul-code">
      <figcaption>
        <span>{title}</span>
        <button
          type="button"
          className="ul-button"
          data-variant="quiet"
          data-ul-copy={`${copy}|${copied}`}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
            } catch {
              return; // Clipboard access denied: leave the label unchanged.
            }
            set(true);
            setTimeout(() => set(false), 2000);
          }}
        >
          <span aria-live="polite">{done ? copied : copy}</span>
        </button>
      </figcaption>
      <pre tabIndex={0} aria-label={title}>
        <code>
          {code.split("\n").map((l, i) => (
            <span
              key={i}
              data-line={
                diff && l[0] === "+"
                  ? "add"
                  : diff && l[0] === "-"
                    ? "remove"
                    : highlight.includes(i + 1)
                      ? "on"
                      : undefined
              }
            >
              {l + "\n"}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
