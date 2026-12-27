const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();
/** Ranked people or items with a value and a small trend. */
export function Leaderboard({
  label,
  items,
}: {
  label: string;
  items: { name: string; value: string; trend?: number[] }[];
}) {
  return (
    <ol className="ul-board" aria-label={label}>
      {items.map((item, i) => {
        const max = Math.max(...(item.trend ?? [1]), 1);
        return (
          <li key={i}>
            <span className="ul-avatar" aria-hidden="true">
              {initials(item.name)}
            </span>
            <span>
              <strong>{item.name}</strong>
              <small>{item.value}</small>
            </span>
            {item.trend && (
              <svg viewBox={`0 0 ${item.trend.length * 6} 24`} aria-hidden="true">
                {item.trend.map((v, k) => (
                  <rect
                    key={k}
                    x={k * 6 + 1}
                    y={24 - (v / max) * 24}
                    width="3.5"
                    height={(v / max) * 24}
                    rx="1"
                  />
                ))}
              </svg>
            )}
          </li>
        );
      })}
    </ol>
  );
}
