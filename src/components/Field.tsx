import { useId, type ComponentPropsWithoutRef as Props } from "react";
export function Field({
  label,
  hint,
  error,
  ...props
}: Props<"input"> & { label: string; hint?: string; error?: string }) {
  const id = useId();
  return (
    <label className="ul-field">
      {label}
      <input
        {...props}
        aria-invalid={error ? true : (props["aria-invalid"] ?? false)}
        aria-describedby={
          [props["aria-describedby"], (error || hint) && id]
            .filter(Boolean)
            .join(" ") || undefined
        }
      />
      {(error || hint) && (
        <small id={id} role={error ? "alert" : undefined}>
          {error || hint}
        </small>
      )}
    </label>
  );
}
