import type { ReactNode as Node } from "react";
/** A row of related figures split by thin rules. */
export function StatStrip({
  items,
}: {
  items: { label: string; value: Node; detail?: Node }[];
}) {
  return (
    <dl className="ul-strip">
      {items.map((s, i) => (
        <div key={i}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
          {s.detail && <dd className="ul-strip-detail">{s.detail}</dd>}
        </div>
      ))}
    </dl>
  );
}
