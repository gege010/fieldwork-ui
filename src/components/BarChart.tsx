import type { Series } from "./types.js";
import { Columns, Plot, scale, usable } from "./Plot.js";
/** Compare series side by side, or stack them into totals. Handles negatives. */
export function BarChart({
  label,
  labels,
  series,
  stacked = false,
  unit,
  table,
}: {
  label: string;
  labels: string[];
  series: Series[];
  stacked?: boolean;
  unit?: string;
  table?: string;
}) {
  if (!usable(labels, series)) return <p className="ul-muted">No data</p>;
  const side = (i: number, sign: number) =>
      series.reduce(
        (sum, s) => sum + Math.max(0, sign * (s.values[i] ?? 0)) * sign,
        0,
      ),
    axis = scale(
      stacked
        ? labels.flatMap((_, i) => [side(i, 1), side(i, -1)])
        : series.flatMap((s) => s.values.map((v) => v ?? 0)),
    );
  return (
    <Plot
      label={label}
      labels={labels}
      series={series}
      unit={unit}
      axis={axis}
      bars={series.map((_, i) => i)}
      table={table}
    >
      <Columns
        series={series}
        count={labels.length}
        stacked={stacked}
        axis={axis}
      />
    </Plot>
  );
}
