import { useId } from "react";
export function Sidebar({
  label,
  sections,
}: {
  label: string;
  sections: {
    title: string;
    items: { title: string; href: string; count?: number; current?: boolean }[];
  }[];
}) {
  const id = useId();
  return (
    <nav className="ul-sidebar" aria-label={label}>
      {sections.map((s, i) => (
        <div key={s.title}>
          <span className="ul-sidebar-title" id={id + i}>
            {s.title}
          </span>
          <ul aria-labelledby={id + i}>
            {s.items.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={item.current ? "page" : undefined}>
                  <span>{item.title}</span>
                  {item.count !== undefined && <span className="ul-count">{item.count}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
