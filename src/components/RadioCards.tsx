import { useId, type ReactNode as Node } from "react";
/** One choice from a few options that need a sentence each, such as plans or roles. */
export function RadioCards({
  label,
  options,
  name,
  defaultValue,
  onChange,
}: {
  label: string;
  options: {
    value: string;
    description?: string;
    meta?: Node;
    disabled?: boolean;
  }[];
  name?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const id = useId();
  return (
    <fieldset className="ul-radio ul-radio-cards">
      <legend>{label}</legend>
      <div>
        {options.map((o, i) => (
          <label key={o.value}>
            <input
              type="radio"
              name={name || id}
              value={o.value}
              disabled={o.disabled}
              defaultChecked={o.value === defaultValue}
              aria-describedby={o.description ? id + i : undefined}
              onChange={() => onChange?.(o.value)}
            />
            <span>
              <strong>{o.value}</strong>
              {o.description && <small id={id + i}>{o.description}</small>}
            </span>
            {o.meta && <span>{o.meta}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
