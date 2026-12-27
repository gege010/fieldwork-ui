import { useEffect, useId, useRef, useState } from "react";
/** Pick any number of options, with an optional box that selects all of them. */
export function CheckboxGroup({
  label,
  hint,
  options,
  name,
  all,
  defaultValue = [],
  onChange,
}: {
  label: string;
  hint?: string;
  options: string[];
  name?: string;
  /** Label of the select-all box. Leave out to hide it. */
  all?: string;
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
}) {
  const id = useId(),
    box = useRef<HTMLInputElement>(null),
    [on, set] = useState(defaultValue);
  const some = on.length > 0 && on.length < options.length;
  useEffect(() => {
    if (box.current) box.current.indeterminate = some;
  }, [some]);
  const change = (next: string[]) => {
    set(next);
    onChange?.(next);
  };
  return (
    <fieldset className="ul-checks" aria-describedby={hint ? id : undefined}>
      <legend>{label}</legend>
      {hint && <small id={id}>{hint}</small>}
      {all && (
        <label className="ul-check">
          <input
            ref={box}
            type="checkbox"
            data-ul-all={some ? "mixed" : ""}
            checked={on.length === options.length}
            onChange={() => change(on.length === options.length ? [] : options)}
          />
          {all}
        </label>
      )}
      <div data-nested={all ? "" : undefined}>
        {options.map((o) => (
          <label className="ul-check" key={o}>
            <input
              type="checkbox"
              name={name}
              value={o}
              checked={on.includes(o)}
              onChange={() =>
                change(
                  options.filter((x) =>
                    x === o ? !on.includes(o) : on.includes(x),
                  ),
                )
              }
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
