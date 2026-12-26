import { type ComponentPropsWithoutRef as Props } from "react";
export function Select({
  label,
  options,
  ...p
}: Props<"select"> & { label: string; options: string[] }) {
  return (
    <label className="ul-field">
      {label}
      <select {...p}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
