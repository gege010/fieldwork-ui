import { Field } from "./Field.js";
import { Button } from "./Button.js";
export function Newsletter({
  title,
  action,
  description,
}: {
  title: string;
  action: string;
  description: string;
}) {
  return (
    <form
      className="ul-cluster"
      method="post"
      action={action}
      aria-label={title}
    >
      <strong>{title}</strong>
      <span>{description}</span>
      <Field
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        required
      />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}
