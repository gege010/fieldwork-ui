import type { Series } from "./types.js";
import { Columns, Plot, scale, usable } from "./Plot.js";
/** Bars with one line over them, on one shared axis so the two stay comparable. */
export function ComboChart({
  label,
  labels,
  bars,
  line,
  unit,
  table,
}: {
  label: string;
  labels: string[];
  bars: Series;
  line: Series;
  unit?: string;
  table?: string;
}) {
  const series = [bars, line];
  if (!usable(labels, series)) return <p className="ul-muted">No data</p>;
  const axis = scale(series.flatMap((s) => s.values.map((v) => v ?? 0)));
  let pen = "M";
  const path = line.values
    .map((v, i) => {
      if (v === null) {
        pen = "M";
        return "";
      }
      const part = `${pen}${((i + 0.5) / labels.length) * 100} ${axis.y(v)}`;
      pen = "L";
      return part;
    })
    .join("");
  return (
    <Plot
      label={label}
      labels={labels}
      series={series}
      unit={unit}
      axis={axis}
      bars={[0]}
      dots={[labels.map(() => null), line.values]}
      table={table}
    >
      <Columns series={[bars]} count={labels.length} stacked axis={axis} />
      <g data-series="1">
        <path className="ul-plot-line" d={path} />
      </g>
    </Plot>
  );
}
