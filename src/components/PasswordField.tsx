import { useState, type ComponentPropsWithoutRef as Props } from "react";
import { InputGroup } from "./InputGroup.js";
/** Password entry with a show and hide control. Set autoComplete to "new-password" on sign-up. */
export function PasswordField({
  label,
  hint,
  error,
  show = "Show",
  hide = "Hide",
  ...props
}: Omit<Props<"input">, "type"> & {
  label: string;
  hint?: string;
  error?: string;
  show?: string;
  hide?: string;
}) {
  const [open, set] = useState(false);
  return (
    <InputGroup
      autoComplete="current-password"
      autoCapitalize="none"
      spellCheck={false}
      {...props}
      type={open ? "text" : "password"}
      label={label}
      hint={hint}
      error={error}
      after={
        <button
          type="button"
          data-ul-reveal={`${show}|${hide}`}
          aria-label={`${open ? hide : show} ${label.toLowerCase()}`}
          onClick={() => set(!open)}
        >
          {open ? hide : show}
        </button>
      }
    />
  );
}
