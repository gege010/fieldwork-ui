import type { ReactNode as Node } from "react";
import { useDismiss } from "./focus.js";
type Link = { title: string; href: string; description?: string };
/** Site navigation with panels of described links. Stacks into one list on small screens. */
export function NavigationMenu({
  brand,
  label = "Main",
  items,
  children,
}: {
  brand: Node;
  label?: string;
  items: ((
    | { links: Link[]; title: string }
    | { href: string; title: string; links?: undefined }
  ) & {
    current?: boolean;
  })[];
  /** Buttons or links at the far end. */
  children?: Node;
}) {
  const ref = useDismiss<HTMLElement>();
  return (
    <header className="ul-nav" ref={ref} data-ul-dismiss="">
      <strong>{brand}</strong>
      <details className="ul-nav-small">
        <summary>Menu</summary>
      </details>
      <nav aria-label={label}>
        <ul>
          {items.map((item) => (
            <li key={item.title}>
              {item.links ? (
                <details
                  onToggle={(e) => {
                    const d = e.currentTarget;
                    if (d.open)
                      for (const o of ref.current?.querySelectorAll<HTMLDetailsElement>(
                        "li > details",
                      ) ?? [])
                        if (o !== d) o.open = false;
                  }}
                >
                  <summary>{item.title}</summary>
                  <ul>
                    {item.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href}>
                          <strong>{l.title}</strong>
                          {l.description && <small>{l.description}</small>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <a
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                >
                  {item.title}
                </a>
              )}
            </li>
          ))}
        </ul>
        {children && <div>{children}</div>}
      </nav>
    </header>
  );
}
