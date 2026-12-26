import type { Children } from "./types.js";
export function Quote({ author, children }: Children & { author: string }) {
  return (
    <figure className="ul-quote">
      <blockquote>{children}</blockquote>
      <figcaption>{author}</figcaption>
    </figure>
  );
}
