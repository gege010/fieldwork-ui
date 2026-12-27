import type { ReactNode as Node } from "react";
export function IconList({ items }: { items: { icon: Node; text: Node }[] }) {
  return (
    <ul className="ul-icon-list">
      {items.map(({ icon, text }, i) => (
        <li key={i}>
          <span aria-hidden="true">{icon}</span>
          <div>{text}</div>
        </li>
      ))}
    </ul>
  );
}
