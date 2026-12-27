/** Parts of a span of time laid along a measuring scale. */
export function Ruler({
  label,
  total,
  unit = "min",
  parts,
  tick = 5,
}: {
  label: string;
  total: number;
  unit?: string;
  parts: { label: string; start: number; end: number }[];
  tick?: number;
}) {
  const pct = (n: number) => `${(n / total) * 100}%`;
  const marks = [];
  for (let n = 0; n <= total; n += tick) marks.push(n);
  return (
    <figure className="ul-ruler">
      <figcaption>{label}</figcaption>
      <ol>
        {parts.map((p, i) => (
          <li key={i} style={{ left: pct(p.start), width: pct(p.end - p.start) }}>
            <strong>{p.label}</strong>
            <small>
              {p.start} to {p.end} {unit}
            </small>
          </li>
        ))}
      </ol>
      <div className="ul-ruler-scale" aria-hidden="true">
        {marks.map((n) => (
          <span key={n} style={{ left: pct(n) }}>
            {n}
          </span>
        ))}
      </div>
    </figure>
  );
}
