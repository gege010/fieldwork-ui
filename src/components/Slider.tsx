import { useId, useState, type ComponentPropsWithoutRef as Props } from "react";
export function Slider({
  label,
  unit = "",
  min = 0,
  max = 100,
  defaultValue,
  onChange,
  ...props
}: Omit<Props<"input">, "type" | "defaultValue" | "onChange"> & {
  label: string;
  unit?: string;
  min?: number;
  max?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
}) {
  const id = useId();
  const [value, set] = useState(defaultValue ?? min);
  return (
    <div className="ul-slider" data-ul-slider>
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id} data-unit={unit}>
        {value}
        {unit}
      </output>
      <input
        {...props}
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          set(Number(e.target.value));
          onChange?.(Number(e.target.value));
        }}
      />
    </div>
  );
}
