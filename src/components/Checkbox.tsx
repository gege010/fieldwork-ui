import { type ComponentPropsWithoutRef as Props } from "react";
export function Checkbox({ label, ...p }: Props<"input"> & { label: string }) {
  return (
    <label className="ul-check">
      <input {...p} type="checkbox" />
      {label}
    </label>
  );
}
