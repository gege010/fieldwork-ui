import { useId } from "react";
export function RadioGroup({
  label,
  options,
  name,
}: {
  label: string;
  options: string[];
  name?: string;
}) {
  const id = useId();
  return (
    <fieldset className="ul-radio">
      <legend>{label}</legend>
      {options.map((o) => (
        <label key={o}>
          <input type="radio" name={name || id} value={o} />
          {o}
        </label>
      ))}
    </fieldset>
  );
}
