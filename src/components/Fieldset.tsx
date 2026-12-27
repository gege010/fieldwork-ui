import { useId, type ReactNode as Node } from "react";
export function Fieldset({
  legend,
  hint,
  disabled,
  children,
}: {
  legend: string;
  hint?: string;
  disabled?: boolean;
  children: Node;
}) {
  const id = useId();
  return (
    <fieldset
      className="ul-cluster"
      disabled={disabled}
      aria-describedby={hint ? id : undefined}
    >
      <legend>{legend}</legend>
      {hint && <p id={id}>{hint}</p>}
      {children}
    </fieldset>
  );
}
