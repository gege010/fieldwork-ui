import { useId, useState, type ComponentPropsWithoutRef as Props } from "react";
export function Textarea({
  label,
  count = false,
  ...p
}: Props<"textarea"> & {
  label: string;
  /** Show how many characters are left. Needs maxLength. */
  count?: boolean;
}) {
  const id = useId(),
    [used, set] = useState(String(p.value ?? p.defaultValue ?? "").length),
    limit = count ? p.maxLength : undefined,
    length = p.value === undefined ? used : String(p.value).length;
  return (
    <label className="ul-field">
      {label}
      <textarea
        {...p}
        aria-describedby={
          [p["aria-describedby"], limit && id].filter(Boolean).join(" ") ||
          undefined
        }
        onChange={(e) => {
          set(e.target.value.length);
          p.onChange?.(e);
        }}
      />
      {limit && (
        <small id={id} data-ul-count={limit}>
          {limit - length} characters left
        </small>
      )}
    </label>
  );
}
