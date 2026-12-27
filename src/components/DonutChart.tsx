import type { Datum } from "./types.js";
import { show } from "./Plot.js";
/** Parts of a whole. Best with two to six parts; use BarList for more. */
export function DonutChart({
  label,
  data,
  unit = "",
  total = "Total",
}: {
  label: string;
  data: Datum[];
  unit?: string;
  total?: string;
}) {
  const sum = data.reduce((s, d) => s + d.value, 0);
  if (!(sum > 0) || !Number.isFinite(sum) || data.some((d) => d.value < 0))
    return <p className="ul-muted">No data</p>;
  let start = 0;
  return (
    <figure className="ul-donut">
      <figcaption>{label}</figcaption>
      <div>
        <div className="ul-donut-dial">
          <svg viewBox="0 0 42 42" aria-hidden="true">
            {data.map((d, i) => {
              const share = (d.value / sum) * 100,
                gap = data.length > 1 && share > 2 ? 0.8 : 0,
                arc = (
                  <circle
                    key={d.label}
                    data-series={i % 6}
                    cx="21"
                    cy="21"
                    r="15.9155"
                    strokeDasharray={`${share - gap} ${100 - share + gap}`}
                    strokeDashoffset={25 - start}
                  />
                );
              start += share;
              return arc;
            })}
          </svg>
          <div>
            <strong>{show(sum, unit)}</strong>
            <small>{total}</small>
          </div>
        </div>
        <ul>
          {data.map((d, i) => (
            <li key={d.label}>
              <i data-series={i % 6} data-shape="bar" />
              <span>{d.label}</span>
              <strong>{show(d.value, unit)}</strong>
              <small>{((d.value / sum) * 100).toFixed(1)}%</small>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
