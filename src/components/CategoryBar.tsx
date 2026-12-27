import type { Datum } from "./types.js";
import { show } from "./Plot.js";
/** One bar split into labelled parts, with an optional marker on the same scale. */
export function CategoryBar({
  label,
  data,
  marker,
  unit = "",
}: {
  label: string;
  data: Datum[];
  marker?: { value: number; label: string };
  unit?: string;
}) {
  const sum = data.reduce((s, d) => s + d.value, 0);
  if (!(sum > 0) || !Number.isFinite(sum) || data.some((d) => d.value < 0))
    return <p className="ul-muted">No data</p>;
  return (
    <figure className="ul-catbar">
      <figcaption>{label}</figcaption>
      {marker && (
        <p
          style={{
            insetInlineStart:
              Math.min(100, Math.max(0, (marker.value / sum) * 100)) + "%",
          }}
        >
          <span>
            {marker.label} {show(marker.value, unit)}
          </span>
        </p>
      )}
      <div aria-hidden="true">
        {data.map((d, i) => (
          <span
            key={d.label}
            data-series={i % 6}
            style={{ flexGrow: d.value }}
          />
        ))}
      </div>
      <ul className="ul-legend">
        {data.map((d, i) => (
          <li key={d.label}>
            <i data-series={i % 6} data-shape="bar" />
            {d.label} <strong>{show(d.value, unit)}</strong>
          </li>
        ))}
      </ul>
    </figure>
  );
}
