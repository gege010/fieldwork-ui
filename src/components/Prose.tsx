import type { Children } from "./types.js";
/** Readable defaults for articles, Markdown output and model replies. */
export function Prose({ children }: Children) {
  return <div className="ul-prose">{children}</div>;
}
