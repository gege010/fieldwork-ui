import type { ReactNode as Node } from "react";
/** A ring of ticks that fills toward a goal. */
export function Gauge({
  label,
  value,
  max = 100,
  display,
  detail,
}: {
  label: string;
  value: number;
  max?: number;
  display?: string;
  detail?: Node;
}) {
  const share = Math.min(Math.max(value / max, 0), 1),
    ticks = 48,
    lit = Math.round(share * ticks);
  return (
    <div
      className="ul-gauge"
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={display ?? `${Math.round(share * 100)}%`}
    >
      <span className="ul-gauge-label">{label}</span>
      <div className="ul-gauge-dial">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          {Array.from({ length: ticks }, (_, i) => {
            const a = ((-225 + (270 * i) / (ticks - 1)) * Math.PI) / 180;
            return (
              <line
                key={i}
                className={i < lit ? "ul-gauge-on" : undefined}
                x1={100 + Math.cos(a) * 72}
                y1={100 + Math.sin(a) * 72}
                x2={100 + Math.cos(a) * 92}
                y2={100 + Math.sin(a) * 92}
              />
            );
          })}
        </svg>
        <div>
          <strong>{display ?? `${Math.round(share * 100)}%`}</strong>
          {detail && <small>{detail}</small>}
        </div>
      </div>
    </div>
  );
}
