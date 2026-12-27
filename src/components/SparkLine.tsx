/** A word-sized trend for table cells and sentences. */
export function SparkLine({ label, data }: { label: string; data: number[] }) {
  if (data.length < 2 || !data.every(Number.isFinite))
    return <span className="ul-muted">No data</span>;
  const min = Math.min(...data),
    span = Math.max(...data) - min;
  const at = (v: number, i: number) =>
    `${2 + (i / (data.length - 1)) * 76},${span ? 18 - ((v - min) / span) * 16 : 10}`;
  const [x, y] = at(data.at(-1)!, data.length - 1).split(",");
  return (
    <svg
      className="ul-spark"
      viewBox="0 0 80 20"
      role="img"
      aria-label={`${label}: ${data.join(", ")}`}
    >
      <polyline points={data.map(at).join(" ")} />
      <circle cx={x} cy={y} r="2" />
    </svg>
  );
}
