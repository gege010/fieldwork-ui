import type { Datum } from "./types.js";
import { Progress } from "./Progress.js";
export function BarList({ items }: { items: Datum[] }) {
  if (
    !items.length ||
    items.some((i) => !Number.isFinite(i.value) || i.value < 0)
  )
    return <p className="ul-muted">No data</p>;
  const max = items.reduce((m, i) => Math.max(m, i.value), 0) || 1;
  return (
    <div className="ul-bars">
      {items.map(({ label, value }, i) => (
        <Progress
          key={i}
          label={`${label} · ${value}`}
          value={100 * (value / max)}
        />
      ))}
    </div>
  );
}
