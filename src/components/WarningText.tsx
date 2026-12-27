import type { Children } from "./types.js";
export function WarningText({ title, children }: Children & { title: string }) {
  return (
    <p className="ul-inset ul-caution">
      <strong>{title}: </strong>
      {children}
    </p>
  );
}
