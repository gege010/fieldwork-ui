export function SummaryBox({
  title,
  points,
}: {
  title: string;
  points: string[];
}) {
  return (
    <aside className="ul-inset" aria-label={title}>
      <strong>{title}</strong>
      <ul>
        {points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </aside>
  );
}
