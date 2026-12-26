import { type ComponentPropsWithoutRef as Props } from "react";
export function Button({
  variant = "primary",
  busy,
  disabled,
  children,
  className = "",
  ...props
}: Props<"button"> & {
  variant?: "primary" | "secondary" | "danger" | "quiet";
  busy?: boolean;
}) {
  return (
    <button
      type="button"
      {...props}
      className={`ul-button ${className}`}
      data-variant={variant}
      aria-busy={busy}
      disabled={disabled || busy}
    >
      {busy ? "Working…" : children}
    </button>
  );
}
