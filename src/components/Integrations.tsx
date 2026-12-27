import type { ReactNode as Node } from "react";
/** Services the product connects to, with what each connection does. */
export function Integrations({
  title,
  description,
  items,
}: {
  title: string;
  description?: Node;
  items: {
    name: string;
    does: string;
    href?: string;
    mark?: Node;
    status?: string;
  }[];
}) {
  return (
    <section className="ul-integrations">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <ul>
        {items.map((i) => (
          <li key={i.name}>
            <span aria-hidden="true">{i.mark ?? i.name.slice(0, 2)}</span>
            <div>
              {i.href ? (
                <a href={i.href}>{i.name}</a>
              ) : (
                <strong>{i.name}</strong>
              )}
              <small>{i.does}</small>
            </div>
            {i.status && <span className="ul-badge">{i.status}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
