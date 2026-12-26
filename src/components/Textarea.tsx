import { type ComponentPropsWithoutRef as Props } from "react";
export function Textarea({
  label,
  ...p
}: Props<"textarea"> & { label: string }) {
  return (
    <label className="ul-field">
      {label}
      <textarea {...p} />
    </label>
  );
}
