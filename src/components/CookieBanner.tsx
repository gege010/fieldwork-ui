import type { Children } from "./types.js";
import { Button } from "./Button.js";
export function CookieBanner({
  title,
  action,
  policy,
  children,
}: Children & { title: string; action: string; policy: string }) {
  return (
    <form className="ul-inset" aria-label={title} method="post" action={action}>
      <strong>{title}</strong>
      <p>
        {children} <a href={policy}>Cookie policy</a>
      </p>
      <div className="ul-row">
        {["Accept analytics", "Essential only"].map((text, i) => (
          <Button
            key={text}
            type="submit"
            name="analytics"
            value={i ? "no" : "yes"}
            variant="secondary"
          >
            {text}
          </Button>
        ))}
      </div>
    </form>
  );
}
