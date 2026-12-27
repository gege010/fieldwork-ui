import {
  useId,
  type ComponentPropsWithoutRef as Props,
  type ReactNode as Node,
} from "react";
/** A field with a unit, prefix or button attached to it. */
export function InputGroup({
  label,
  hint,
  error,
  before,
  after,
  ...props
}: Props<"input"> & {
  label: string;
  hint?: string;
  error?: string;
  before?: Node;
  after?: Node;
}) {
  const own = useId(),
    id = props.id ?? own;
  return (
    <div className="ul-field">
      <label htmlFor={id}>{label}</label>
      <div className="ul-input-group">
        {before && <span>{before}</span>}
        <input
          {...props}
          id={id}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={
            [props["aria-describedby"], (error || hint) && own + "h"]
              .filter(Boolean)
              .join(" ") || undefined
          }
        />
        {after && <span>{after}</span>}
      </div>
      {(error || hint) && (
        <small id={own + "h"} role={error ? "alert" : undefined}>
          {error || hint}
        </small>
      )}
    </div>
  );
}
