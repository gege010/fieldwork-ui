import { show } from "./Plot.js";
/** Linear interpolation across sorted finite observations. Whiskers show min and max. */
export function Distribution({
  label,
  values,
  unit = "",
}: {
  label: string;
  values: number[];
  unit?: string;
}) {
  const data = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!data.length) return <p className="ul-muted">{label}: No data</p>;
  const stats = ["Min", "Q1", "Median", "Q3", "Max"].map((name, i) => {
    const index = (i * (data.length - 1)) / 4,
      fraction = index % 1;
    return {
      name,
      value:
        data[Math.floor(index)] * (1 - fraction) +
        data[Math.ceil(index)] * fraction,
    };
  });
  const low = data[0],
    high = data[data.length - 1];
  const x = (v: number) =>
    high === low
      ? 50
      : 2 + 96 * ((v / 2 - low / 2) / (high / 2 - low / 2) || 0);
  return (
    <figure className="ul-distribution">
      <figcaption>{label}</figcaption>
      <svg viewBox="0 0 100 12" aria-hidden="true">
        <path
          d={`M${x(low)} 6H${x(high)}`}
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <rect
          x={x(stats[1].value)}
          y="2"
          width={x(stats[3].value) - x(stats[1].value)}
          height="8"
          fill="var(--ul-accent)"
        />
        {[low, stats[2].value, high].map((v, i) => (
          <path
            key={i}
            d={`M${x(v)} 0V12`}
            stroke="currentColor"
            strokeWidth="0.8"
          />
        ))}
      </svg>
      <dl>
        {stats.map((s) => (
          <div key={s.name}>
            <dt>{s.name}</dt>
            <dd>{show(s.value, unit)}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
