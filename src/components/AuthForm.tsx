import { useState, type ReactNode as Node } from "react";
import { Field } from "./Field.js";
import { PasswordField } from "./PasswordField.js";
import { Button } from "./Button.js";
import { Separator } from "./Separator.js";
const copy = {
  login: { title: "Log in", submit: "Log in" },
  signup: { title: "Create your account", submit: "Create account" },
  reset: { title: "Reset your password", submit: "Send reset link" },
};
/** Log in, sign up or reset a password. Throw an Error from `onSubmit` to show its message. */
export function AuthForm({
  mode = "login",
  title = copy[mode].title,
  submit = copy[mode].submit,
  description,
  providers = [],
  forgot,
  footer,
  action,
  onSubmit,
}: {
  mode?: "login" | "signup" | "reset";
  title?: string;
  submit?: string;
  description?: Node;
  /** Other sign-in methods, each a link that starts its flow. */
  providers?: { text: string; href: string; mark?: Node }[];
  /** Link to the reset page, shown in login mode. */
  forgot?: { text: string; href: string };
  footer?: Node;
  action?: string;
  onSubmit?: (data: FormData) => void | Promise<void>;
}) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <section className="ul-auth">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {providers.length > 0 && (
        <>
          <ul>
            {providers.map((p) => (
              <li key={p.text}>
                <a href={p.href}>
                  {p.mark && <span aria-hidden="true">{p.mark}</span>}
                  {p.text}
                </a>
              </li>
            ))}
          </ul>
          <Separator label="or" />
        </>
      )}
      <form
        action={action}
        method="post"
        onSubmit={async (e) => {
          if (!onSubmit) return;
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setBusy(true);
          setError("");
          try {
            await onSubmit(data);
          } catch (x) {
            setError(
              x instanceof Error && x.message
                ? x.message
                : "That did not work. Try again.",
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        <p role="alert">{error}</p>
        {mode === "signup" && (
          <Field label="Name" name="name" autoComplete="name" required />
        )}
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        {mode !== "reset" && (
          <PasswordField
            label="Password"
            name="password"
            required
            minLength={mode === "signup" ? 12 : undefined}
            hint={mode === "signup" ? "At least 12 characters" : undefined}
            autoComplete={
              mode === "signup" ? "new-password" : "current-password"
            }
          />
        )}
        {mode === "login" && forgot && <a href={forgot.href}>{forgot.text}</a>}
        <Button type="submit" busy={busy}>
          {submit}
        </Button>
      </form>
      {footer && <small>{footer}</small>}
    </section>
  );
}
