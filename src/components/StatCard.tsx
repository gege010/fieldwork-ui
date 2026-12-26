import type { ReactNode as Node } from "react";
export function StatCard({
  label,
  value,
  delta,
  trend = "up",
  good,
  data,
  detail,
}: {
  label: string;
  value: Node;
  delta?: string;
  trend?: "up" | "down";
  good?: boolean;
  data?: number[];
  detail?: Node;
}) {
  const positive = good ?? trend === "up";
  let line = "";
  if (data && data.length > 1) {
    const min = Math.min(...data),
      span = Math.max(...data) - min || 1;
    line = data
      .map(
        (v, i) =>
          `${((i / (data.length - 1)) * 100).toFixed(1)},${(28 - ((v - min) / span) * 24).toFixed(1)}`,
      )
      .join(" ");
  }
  return (
    <div className="ul-stat">
      <div className="ul-stat-head">
        <span>{label}</span>
        {delta && (
          <span
            className="ul-delta"
            data-tone={positive ? "positive" : "negative"}
          >
            <span aria-hidden="true">{trend === "up" ? "↑" : "↓"}</span>
            {delta}
          </span>
        )}
      </div>
      <strong>{value}</strong>
      {line && (
        <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
          <polygon className="ul-stat-area" points={`0,30 ${line} 100,30`} />
          <polyline
            points={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {detail && <small>{detail}</small>}
    </div>
  );
}
