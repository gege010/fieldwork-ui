import { type ReactNode as Node } from "react";
export function DescriptionList({
  items,
}: {
  items: { term: string; detail: Node }[];
}) {
  return (
    <dl className="ul-dl">
      {items.map(({ term, detail }) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
