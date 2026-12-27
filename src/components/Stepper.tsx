import { useId, useState } from "react";
/** A number you nudge up or down, or type. */
export function Stepper({
  label,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange?: (value: number) => void;
}) {
  const id = useId(),
    [value, set] = useState(defaultValue);
  const update = (n: number) => {
    const v = Math.min(max, Math.max(min, Math.round(n / step) * step));
    set(v);
    onChange?.(v);
  };
  return (
    <div className="ul-stepper" role="group" aria-labelledby={id}>
      <span id={id}>{label}</span>
      <div>
        <button
          type="button"
          aria-label={`Decrease ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => update(value - step)}
        >
          <span aria-hidden="true">−</span>
        </button>
        <input
          type="number"
          inputMode="decimal"
          aria-labelledby={id}
          value={value}
          min={Number.isFinite(min) ? min : undefined}
          max={Number.isFinite(max) ? max : undefined}
          step={step}
          onChange={(e) => update(Number(e.target.value))}
        />
        {unit && <span className="ul-stepper-unit">{unit}</span>}
        <button
          type="button"
          aria-label={`Increase ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => update(value + step)}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </div>
  );
}
