import type { Children } from "./types.js";
export function Accordion({ title, children }: Children & { title: string }) {
  return (
    <details className="ul-fold">
      <summary>{title}</summary>
      {children}
    </details>
  );
}
