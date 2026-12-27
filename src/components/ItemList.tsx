import type { ReactNode as Node } from "react";
/** Rows of things with an optional picture, detail and action: people, files, settings. */
export function ItemList({
  label,
  items,
}: {
  label: string;
  items: {
    title: string;
    description?: Node;
    href?: string;
    media?: Node;
    action?: Node;
  }[];
}) {
  return (
    <ul className="ul-items" aria-label={label}>
      {items.map((item) => (
        <li key={item.title}>
          {item.media && <span className="ul-items-media">{item.media}</span>}
          <span>
            {item.href ? (
              <a href={item.href}>{item.title}</a>
            ) : (
              <strong>{item.title}</strong>
            )}
            {item.description && <small>{item.description}</small>}
          </span>
          {item.action && (
            <span className="ul-items-action">{item.action}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
