import type { Children } from "./types.js";
export function Hero({
  title,
  description,
  children,
}: { title: string; description: string } & Children) {
  return (
    <section className="ul-hero">
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </section>
  );
}
