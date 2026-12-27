// Shared frame for the axis charts: scale, grid, hover readout, legend and data table.
import type { ReactNode as Node } from "react";
import type { Series } from "./types.js";
const number = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });
export const show = (v: number | null | undefined, unit = "") =>
  v == null ? "No data" : number.format(v) + unit;
export const usable = (labels: string[], series: Series[]) =>
  labels.length > 0 &&
  series.length > 0 &&
  series.every(
    (s) =>
      s.values.length === labels.length &&
      s.values.some((v) => v !== null) &&
      s.values.every((v) => v === null || Number.isFinite(v)),
  );
/** Rounded axis bounds that always include zero. */
export function scale(values: number[]) {
  const low = Math.min(0, ...values),
    high = Math.max(0, ...values),
    raw = (high - low || 1) / 4,
    power = 10 ** Math.floor(Math.log10(raw)),
    step = [1, 2, 2.5, 5, 10].find((m) => m * power >= raw * 0.999)! * power,
    min = Math.floor(low / step + 1e-9) * step,
    count = Math.max(1, Math.ceil((high - min) / step - 1e-9)),
    max = min + count * step;
  return {
    ticks: Array.from(
      { length: count + 1 },
      (_, i) => +(min + i * step).toPrecision(12),
    ),
    y: (v: number) => 100 - ((v - min) / (max - min)) * 100,
  };
}
export function Plot({
  label,
  labels,
  series,
  unit = "",
  axis,
  dots,
  bars = [],
  table = "Show data",
  children,
}: {
  label: string;
  labels: string[];
  series: Series[];
  unit?: string;
  axis: ReturnType<typeof scale>;
  /** Plotted height per series, used for the hover points. */
  dots?: (number | null)[][];
  /** Indexes of series drawn as bars, for the legend swatch. */
  bars?: number[];
  table?: string;
  children: Node;
}) {
  const stride = Math.ceil(labels.length / 8);
  return (
    <figure className="ul-plot">
      <figcaption>{label}</figcaption>
      {series.length > 1 && (
        <ul className="ul-legend">
          {series.map((s, i) => (
            <li key={s.name}>
              <i
                data-series={i % 6}
                data-shape={bars.includes(i) ? "bar" : "line"}
              />
              {s.name}
            </li>
          ))}
        </ul>
      )}
      <div className="ul-plot-body">
        <div className="ul-plot-y" aria-hidden="true">
          {axis.ticks.map((t) => (
            <span key={t} style={{ top: axis.y(t) + "%" }}>
              {show(t, unit)}
            </span>
          ))}
        </div>
        <div className="ul-plot-area">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            role="img"
            aria-label={`${label}. ${series.map((s) => s.name).join(", ")}, ${labels[0]} to ${labels.at(-1)}. Exact values are in the table below.`}
          >
            {axis.ticks.map((t) => (
              <path
                key={t}
                className="ul-plot-grid"
                data-zero={t === 0 || undefined}
                d={`M0 ${axis.y(t)}H100`}
              />
            ))}
            {children}
          </svg>
          <div className="ul-plot-hits" aria-hidden="true">
            {labels.map((l, i) => (
              <div key={i} data-edge={i >= labels.length / 2 ? "end" : "start"}>
                {dots?.map((d, s) =>
                  d[i] == null ? null : (
                    <b
                      key={s}
                      data-series={s % 6}
                      style={{ top: axis.y(d[i]!) + "%" }}
                    />
                  ),
                )}
                <div className="ul-plot-tip">
                  <strong>{l}</strong>
                  {series.map((s, k) => (
                    <span key={s.name}>
                      <i
                        data-series={k % 6}
                        data-shape={bars.includes(k) ? "bar" : "line"}
                      />
                      {s.name}
                      <em>{show(s.values[i], unit)}</em>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="ul-plot-x" aria-hidden="true">
          {labels.map((l, i) => (
            <span key={i}>{i % stride === 0 ? l : ""}</span>
          ))}
        </div>
      </div>
      <details className="ul-plot-data">
        <summary>{table}</summary>
        <div className="ul-table" role="region" aria-label={label} tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Label</th>
                {series.map((s) => (
                  <th scope="col" key={s.name}>
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((l, i) => (
                <tr key={i}>
                  <th scope="row">{l}</th>
                  {series.map((s) => (
                    <td key={s.name}>{show(s.values[i], unit)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
/** Column rectangles for BarChart and ComboChart, in the 0-100 plot space. */
export function Columns({
  series,
  count,
  stacked,
  axis,
}: {
  series: Series[];
  count: number;
  stacked: boolean;
  axis: ReturnType<typeof scale>;
}) {
  const slot = 100 / count,
    wide = slot * 0.68,
    each = stacked ? wide : wide / series.length;
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        let up = 0,
          down = 0;
        return series.map((s, k) => {
          const v = s.values[i];
          if (!v) return null;
          const from = stacked ? (v > 0 ? up : down) : 0,
            to = from + v;
          if (v > 0) up = to;
          else down = to;
          const top = axis.y(Math.max(from, to));
          return (
            <rect
              key={`${i}-${k}`}
              data-series={k % 6}
              x={i * slot + slot * 0.16 + (stacked ? 0 : k * each)}
              y={top}
              width={each * (stacked || series.length === 1 ? 1 : 0.92)}
              height={axis.y(Math.min(from, to)) - top}
            />
          );
        });
      })}
    </>
  );
}
