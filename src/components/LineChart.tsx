import type { Series } from "./types.js";
import { Plot, scale, usable } from "./Plot.js";
/** Compare up to six series over ordered labels. A null value leaves a gap. */
export function LineChart({
  label,
  labels,
  series,
  area = false,
  stacked = false,
  unit,
  table,
}: {
  label: string;
  labels: string[];
  series: Series[];
  /** Fill under each line. */
  area?: boolean;
  /** Stack the series so the top edge is the total. Implies area. */
  stacked?: boolean;
  unit?: string;
  /** Text of the control that reveals the data table. */
  table?: string;
}) {
  if (!usable(labels, series)) return <p className="ul-muted">No data</p>;
  const totals = labels.map(() => 0),
    tops = series.map((s) =>
      s.values.map((v, i) => (stacked ? (totals[i] += v ?? 0) : v)),
    ),
    axis = scale(tops.flat().filter((v): v is number => v !== null)),
    x = (i: number) => ((i + 0.5) / labels.length) * 100;
  // Split each series at its gaps, so a missing value is never drawn as a value.
  const runs = (points: (number | null)[]) => {
    const out: [number, number][][] = [[]];
    points.forEach((v, i) =>
      v === null ? out.push([]) : out.at(-1)!.push([i, v]),
    );
    return out.filter((r) => r.length);
  };
  return (
    <Plot
      label={label}
      labels={labels}
      series={series}
      unit={unit}
      axis={axis}
      dots={tops}
      table={table}
    >
      {tops.map((points, s) => (
        <g key={s} data-series={s % 6}>
          {runs(points).map((run, r) => {
            const line = run.map(([i, v]) => `${x(i)} ${axis.y(v)}`),
              floor = stacked && s ? tops[s - 1] : null,
              base = [...run]
                .reverse()
                .map(([i]) => `${x(i)} ${axis.y(floor?.[i] ?? 0)}`);
            return (
              <g key={r}>
                {(area || stacked) && (
                  <path
                    className="ul-plot-fill"
                    data-stacked={stacked || undefined}
                    d={`M${[...line, ...base].join("L")}Z`}
                  />
                )}
                <path
                  className="ul-plot-line"
                  d={`M${line.join("L")}${run.length === 1 ? "h.01" : ""}`}
                />
              </g>
            );
          })}
        </g>
      ))}
    </Plot>
  );
}
