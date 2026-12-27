import type { Datum } from "./types.js";
/** Vertical columns, drawn as bars or stacked dots, with an optional
 *  highlighted range and one annotated column. */
export function ColumnChart({
  label,
  data,
  highlight,
  marker,
  variant = "bars",
  unit = "",
}: {
  label: string;
  data: Datum[];
  highlight?: [number, number];
  marker?: { index: number; text: string };
  variant?: "bars" | "dots";
  unit?: string;
}) {
  if (!data.length || !data.every((d) => Number.isFinite(d.value) && d.value >= 0))
    return <p className="ul-muted">No data</p>;
  const W = 600,
    H = 180,
    top = marker ? 34 : 8,
    max = Math.max(...data.map((d) => d.value)) || 1,
    step = W / data.length,
    on = (i: number) => !highlight || (i >= highlight[0] && i <= highlight[1]);
  const rows = 14,
    dot = (H - top) / rows;
  return (
    <figure className="ul-columns" data-variant={variant}>
      <figcaption>{label}</figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${label}: ${data.map((d) => `${d.label} ${d.value}${unit}`).join(", ")}`}
      >
        {highlight && (
          <rect
            className="ul-columns-range"
            x={highlight[0] * step}
            y={top - 6}
            width={(highlight[1] - highlight[0] + 1) * step}
            height={H - top + 6}
            rx="4"
          />
        )}
        {data.map((d, i) => {
          const h = (d.value / max) * (H - top),
            x = i * step,
            cls = on(i) ? "ul-columns-on" : "ul-columns-off";
          if (variant === "dots") {
            const n = Math.max(1, Math.round((d.value / max) * rows));
            return (
              <g className={cls} key={i}>
                {Array.from({ length: n }, (_, k) => (
                  <circle
                    key={k}
                    cx={x + step / 2}
                    cy={H - dot / 2 - k * dot}
                    r={Math.min(step, dot) * 0.34}
                  />
                ))}
              </g>
            );
          }
          return (
            <rect
              className={cls}
              key={i}
              x={x + step * 0.18}
              y={H - h}
              width={step * 0.64}
              height={Math.max(h, 2)}
              rx={Math.min(3, step * 0.2)}
            />
          );
        })}
        {marker && data[marker.index] && (
          <g className="ul-columns-marker">
            <line
              x1={(marker.index + 0.5) * step}
              x2={(marker.index + 0.5) * step}
              y1={24}
              y2={H}
            />
            <rect
              x={Math.min(Math.max((marker.index + 0.5) * step - 60, 0), W - 120)}
              y="2"
              width="120"
              height="22"
              rx="11"
            />
            <text
              x={Math.min(Math.max((marker.index + 0.5) * step, 60), W - 60)}
              y="17"
              textAnchor="middle"
            >
              {marker.text}
            </text>
          </g>
        )}
      </svg>
      <div className="ul-row">
        <span>{data[0].label}</span>
        <span>{data[data.length - 1].label}</span>
      </div>
    </figure>
  );
}
