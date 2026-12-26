export function Steps({
  label,
  steps,
  current,
  done = "Completed",
}: {
  label: string;
  steps: string[];
  current: number;
  done?: string;
}) {
  return (
    <ol className="ul-steps" aria-label={label}>
      {steps.map((step, i) => (
        <li
          key={i}
          data-state={
            i < current ? "done" : i === current ? "current" : "upcoming"
          }
          aria-current={i === current ? "step" : undefined}
        >
          {i < current && <span className="ul-sr">{done}: </span>}
          {step}
        </li>
      ))}
    </ol>
  );
}
