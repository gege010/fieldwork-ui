import type { ReactNode as Node } from "react";
/** A segmented level, like a battery, with an optional projected share. */
export function LevelMeter({
  label,
  value,
  projected,
  segments = 10,
  detail,
}: {
  label: string;
  value: number;
  projected?: number;
  segments?: number;
  detail?: Node;
}) {
  const v = Math.min(Math.max(value, 0), 100),
    p = Math.min(Math.max(projected ?? v, v), 100);
  return (
    <div
      className="ul-level"
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      aria-valuetext={projected ? `${v}%, ${p}% after charging` : `${v}%`}
    >
      <span className="ul-level-label">{label}</span>
      <strong>{v}%</strong>
      <div className="ul-level-bars" aria-hidden="true">
        {Array.from({ length: segments }, (_, i) => {
          const at = ((i + 1) / segments) * 100;
          return (
            <span
              key={i}
              data-state={at <= v + 0.01 ? "on" : at <= p + 0.01 ? "next" : "off"}
            />
          );
        })}
      </div>
      {detail && <small>{detail}</small>}
    </div>
  );
}
