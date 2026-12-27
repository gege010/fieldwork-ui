import type { Datum } from "./types.js";
/** Stages that narrow as people drop out, with counts and step conversion. */
export function Funnel({ label, stages }: { label: string; stages: Datum[] }) {
  if (stages.length < 2) return <p className="ul-muted">No data</p>;
  const W = 500,
    H = 160,
    max = Math.max(...stages.map((s) => s.value)) || 1,
    w = W / stages.length,
    half = (v: number) => Math.max(4, ((v / max) * H) / 2);
  return (
    <figure className="ul-funnel">
      <figcaption>{label}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" preserveAspectRatio="none">
        {stages.map((s, i) => {
          const a = half(s.value),
            b = half(stages[i + 1]?.value ?? s.value * 0.85),
            x0 = i * w,
            x1 = x0 + w,
            c = H / 2,
            m = x0 + w * 0.5;
          return (
            <path
              key={i}
              style={{ fillOpacity: 1 - (i / stages.length) * 0.55 }}
              d={`M${x0} ${c - a} C${m} ${c - a} ${m} ${c - b} ${x1} ${c - b} L${x1} ${c + b} C${m} ${c + b} ${m} ${c + a} ${x0} ${c + a}Z`}
            />
          );
        })}
      </svg>
      <ol>
        {stages.map((s, i) => (
          <li key={i}>
            <strong>{s.value.toLocaleString("en-US")}</strong>
            <span>{s.label}</span>
            {i > 0 && (
              <small>
                {Math.round((s.value / (stages[i - 1].value || 1)) * 100)}% of{" "}
                {stages[i - 1].label.toLowerCase()}
              </small>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
