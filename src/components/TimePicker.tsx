import type { ComponentPropsWithoutRef as Props } from "react";
import { Field } from "./Field.js";
export function TimePicker({
  minutes = 1,
  ...props
}: Omit<Props<"input">, "type" | "step"> & {
  label: string;
  hint?: string;
  error?: string;
  minutes?: number;
}) {
  if (!Number.isSafeInteger(minutes) || minutes < 1 || minutes > 1440)
    throw new RangeError("Invalid minute interval");
  return <Field {...props} type="time" step={minutes * 60} />;
}
