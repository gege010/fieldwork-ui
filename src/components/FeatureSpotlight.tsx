import type { ReactNode as Node } from "react";
export function FeatureSpotlight({
  title,
  items,
  media,
}: {
  title: string;
  items: { title: string; body: Node }[];
  media?: Node;
}) {
  return (
    <section className="ul-grid">
      <div>
        <h2>{title}</h2>
        {items.map((it, i) => (
          <details className="ul-fold" key={i} open={i === 0}>
            <summary>{it.title}</summary>
            {it.body}
          </details>
        ))}
      </div>
      {media}
    </section>
  );
}
