import type { Children } from "./types.js";
export function CallToAction({
  title,
  children,
}: Children & { title: string }) {
  return (
    <section className="ul-row ul-cta">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
