import { useId, useState, type ReactNode as Node } from "react";
/** An agent asks before it acts. Shows exactly what will run and what it touches. */
export function ApprovalCard({
  title,
  request,
  effects = [],
  approve = "Allow once",
  deny = "Do not allow",
  outcomes = ["Allowed", "Not allowed"],
  children,
  onDecision,
}: {
  title: string;
  /** The exact command, query or message. */
  request: string;
  /** Plain statements of what changes. */
  effects?: string[];
  approve?: string;
  deny?: string;
  outcomes?: [string, string];
  children?: Node;
  onDecision?: (allowed: boolean) => void;
}) {
  const id = useId(),
    [done, set] = useState<boolean | null>(null);
  const decide = (ok: boolean) => {
    set(ok);
    onDecision?.(ok);
  };
  return (
    <section
      className="ul-approval"
      aria-labelledby={id}
      data-ul-outcomes={outcomes.join("|")}
    >
      <strong id={id}>{title}</strong>
      {children}
      <pre tabIndex={0} aria-label="Request">
        <code>{request}</code>
      </pre>
      {effects.length > 0 && (
        <ul>
          {effects.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}
      <div role="status">{done === null ? "" : outcomes[done ? 0 : 1]}</div>
      <footer hidden={done !== null}>
        <button
          type="button"
          className="ul-button"
          onClick={() => decide(true)}
        >
          {approve}
        </button>
        <button
          type="button"
          className="ul-button"
          data-variant="secondary"
          onClick={() => decide(false)}
        >
          {deny}
        </button>
      </footer>
    </section>
  );
}
