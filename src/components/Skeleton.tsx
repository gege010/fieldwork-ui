export function Skeleton({
  lines = 3,
  label = "Loading",
}: {
  lines?: number;
  label?: string;
}) {
  return (
    <div className="ul-skeleton" role="status" aria-live="polite">
      <span className="ul-sr">{label}</span>
      {Array.from({ length: Math.max(1, lines) }, (_, i) => (
        <span key={i} aria-hidden="true" />
      ))}
    </div>
  );
}
