import type { ReactNode as Node } from "react";
/** What an agent did, step by step. Steps with output open to show it. */
export function Trace({
  label,
  steps,
}: {
  label: string;
  steps: {
    title: string;
    state?: "done" | "running" | "failed";
    time?: string;
    output?: Node;
  }[];
}) {
  const words = { done: "Done", running: "Running", failed: "Failed" };
  return (
    <ol className="ul-trace" aria-label={label}>
      {steps.map((s, i) => {
        const state = s.state ?? "done",
          line = (
            <>
              <span>{s.title}</span>
              <small>
                <span className={state === "done" ? "ul-sr" : undefined}>
                  {words[state]}
                </span>{" "}
                {s.time}
              </small>
            </>
          );
        return (
          <li key={i} data-state={state}>
            {s.output ? (
              <details open={state === "failed"}>
                <summary>{line}</summary>
                <div>{s.output}</div>
              </details>
            ) : (
              <div className="ul-trace-line">{line}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
