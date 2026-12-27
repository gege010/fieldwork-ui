import type { Children } from "./types.js";
import type { ReactNode as Node } from "react";
/** Text beside a picture, chart or live component. */
export function ContentSection({
  title,
  media,
  flip = false,
  children,
}: Children & { title: string; media: Node; flip?: boolean }) {
  return (
    <section className="ul-content" data-flip={flip || undefined}>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <div>{media}</div>
    </section>
  );
}
