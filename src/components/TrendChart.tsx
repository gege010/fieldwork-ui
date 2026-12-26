export function TrendChart({ label, data }: { label: string; data: number[] }) {
  if (!data.length || !data.every(Number.isFinite))
    return <p className="ul-muted">No data</p>;
  const low = data.reduce((a, b) => Math.min(a, b)),
    high = data.reduce((a, b) => Math.max(a, b));
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1;
  const points = data.map((v, i) => [
    data.length === 1 ? 240 : 8 + (464 * i) / (data.length - 1),
    low === high
      ? 75
      : 135 - (120 * (v / scale - low / scale)) / (high / scale - low / scale),
  ]);
  const last = points[points.length - 1];
  return (
    <figure className="ul-chart">
      <figcaption>{label}</figcaption>
      <svg
        role="img"
        aria-label={label + ": " + data.join(", ")}
        viewBox="0 0 480 150"
      >
        {[15, 55, 95, 135].map((y) => (
          <path
            key={y}
            d={`M8 ${y}h464`}
            stroke="var(--ul-line)"
            strokeDasharray="2 5"
            strokeLinecap="round"
          />
        ))}
        {points.length > 1 && (
          <path
            className="ul-chart-area"
            d={`M${points[0][0]} 135L${points.map((p) => p.join(" ")).join("L")}L${last[0]} 135Z`}
          />
        )}
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={points.map((p) => p.join(",")).join(" ")}
        />
        <circle className="ul-chart-halo" cx={last[0]} cy={last[1]} r="10" />
        <circle
          cx={last[0]}
          cy={last[1]}
          r="4.5"
          fill="currentColor"
          stroke="var(--ul-bg)"
          strokeWidth="2"
        />
      </svg>
      <div className="ul-row">
        <span>Min {low}</span>
        <span>Max {high}</span>
      </div>
    </figure>
  );
}
