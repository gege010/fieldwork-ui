import { type ComponentPropsWithoutRef as Props } from "react";
import { Checkbox } from "./Checkbox.js";
export function Switch(p: Props<"input"> & { label: string }) {
  return <Checkbox {...p} role="switch" />;
}
