import { useState, type ReactNode as Node } from "react";
import { Field } from "./Field.js";
import { Textarea } from "./Textarea.js";
import { Select } from "./Select.js";
import { Button } from "./Button.js";
/** Name, email, topic and message. `onSubmit` may return a promise; a rejection keeps the text. */
export function ContactForm({
  title,
  children,
  topics = [],
  submit = "Send message",
  sent = "Message sent. We will reply by email.",
  failed = "The message was not sent. Your text is still here, so try again.",
  action,
  onSubmit,
}: {
  title: string;
  /** Other ways to get in touch, and how long a reply takes. */
  children?: Node;
  topics?: string[];
  submit?: string;
  sent?: string;
  failed?: string;
  /** Form endpoint for use without JavaScript. */
  action?: string;
  onSubmit?: (data: FormData) => void | Promise<void>;
}) {
  const [state, set] = useState<"idle" | "busy" | "sent" | "failed">("idle");
  return (
    <section className="ul-contact">
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <form
        action={action}
        method={action ? "post" : undefined}
        onSubmit={async (e) => {
          if (!onSubmit) return;
          e.preventDefault();
          const form = e.currentTarget;
          set("busy");
          try {
            await onSubmit(new FormData(form));
            form.reset();
            set("sent");
          } catch {
            set("failed");
          }
        }}
      >
        <Field label="Name" name="name" autoComplete="name" required />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        {topics.length > 0 && (
          <Select label="Topic" name="topic" options={topics} />
        )}
        <Textarea label="Message" name="message" rows={5} required />
        <Button type="submit" busy={state === "busy"}>
          {submit}
        </Button>
        <p
          role="status"
          data-tone={state === "failed" ? "negative" : "positive"}
        >
          {state === "sent" ? sent : state === "failed" ? failed : ""}
        </p>
      </form>
    </section>
  );
}
