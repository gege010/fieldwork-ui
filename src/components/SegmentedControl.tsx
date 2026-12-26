import { useId } from "react";
export function SegmentedControl({
  label,
  options,
  name,
  defaultValue,
  onChange,
}: {
  label: string;
  options: string[];
  name?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const id = useId();
  return (
    <fieldset className="ul-segmented">
      <legend>{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o}>
            <input
              type="radio"
              name={name || id}
              value={o}
              defaultChecked={o === (defaultValue ?? options[0])}
              onChange={() => onChange?.(o)}
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
