import { useEffect, useId, useRef } from "react";
/** Lists every problem above a form and links to each field. Render it after a failed submit. */
export function ErrorSummary({
  title = "Check these answers",
  errors,
  focus = false,
}: {
  title?: string;
  /** `field` is the id of the input to jump to. */
  errors: { field: string; message: string }[];
  /** Move focus here when the list changes. Set it when showing the summary after a submit. */
  focus?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null),
    id = useId(),
    key = errors.map((e) => e.field + e.message).join();
  useEffect(() => {
    if (focus && key) ref.current?.focus();
  }, [focus, key]);
  if (!errors.length) return null;
  return (
    <div
      className="ul-errors"
      role="alert"
      aria-labelledby={id}
      tabIndex={-1}
      ref={ref}
    >
      <strong id={id}>{title}</strong>
      <ul>
        {errors.map((e) => (
          <li key={e.field}>
            <a
              href={"#" + e.field}
              onClick={(ev) => {
                const el = document.getElementById(e.field);
                if (!el) return;
                ev.preventDefault();
                el.focus();
              }}
            >
              {e.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
