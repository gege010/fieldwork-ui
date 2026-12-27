import type { ReactNode as Node } from "react";
/** Completion of one task, for places too tight for a Progress bar. */
export function ProgressCircle({
  label,
  value,
  children,
}: {
  label: string;
  value: number;
  children?: Node;
}) {
  const v = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return (
    <div className="ul-ring">
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={v}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <svg viewBox="0 0 42 42" aria-hidden="true">
          <circle cx="21" cy="21" r="15.9155" />
          {v > 0 && (
            <circle
              cx="21"
              cy="21"
              r="15.9155"
              strokeDasharray={`${v} 100`}
              strokeDashoffset="25"
            />
          )}
        </svg>
        <strong>{Math.round(v)}%</strong>
      </div>
      <span>
        {label}
        {children && <small>{children}</small>}
      </span>
    </div>
  );
}
