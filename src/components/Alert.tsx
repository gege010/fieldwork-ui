import type { Children, Tone } from "./types.js";
export function Alert({
  title,
  children,
  tone = "neutral",
}: Children & { title: string; tone?: Tone }) {
  return (
    <div
      className="ul-alert"
      data-tone={tone}
      role={tone === "negative" ? "alert" : "status"}
    >
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}
