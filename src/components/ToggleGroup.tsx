import { useState, type ReactNode as Node } from "react";
/** Several independent on/off options. For exactly one choice use SegmentedControl. */
export function ToggleGroup({
  label,
  options,
  defaultValue = [],
  onChange,
}: {
  label: string;
  options: { value: string; icon?: Node }[];
  defaultValue?: string[];
  onChange?: (on: string[]) => void;
}) {
  const [on, set] = useState(defaultValue);
  return (
    <div className="ul-group" role="group" aria-label={label}>
      {options.map(({ value, icon }) => (
        <button
          key={value}
          type="button"
          className="ul-toggle"
          aria-pressed={on.includes(value)}
          aria-label={icon ? value : undefined}
          onClick={() => {
            const next = on.includes(value)
              ? on.filter((v) => v !== value)
              : [...on, value];
            set(next);
            onChange?.(next);
          }}
        >
          {icon ?? value}
        </button>
      ))}
    </div>
  );
}
