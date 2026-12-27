/** Terminal or code output in a window frame, with an optional status. */
export function CodeWindow({
  title,
  lines,
  status,
  tone = "neutral",
}: {
  title: string;
  lines: string[];
  status?: string;
  tone?: "neutral" | "positive" | "negative";
}) {
  return (
    <figure className="ul-window">
      <div className="ul-window-bar">
        <span className="ul-window-dots" aria-hidden="true" />
        <figcaption>{title}</figcaption>
        {status && (
          <span className="ul-badge" data-tone={tone}>
            {status}
          </span>
        )}
      </div>
      <pre tabIndex={0}>
        <code>
          {lines.map((l, i) => (
            <span key={i} data-kind={l.startsWith("$ ") ? "command" : undefined}>
              {l}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
