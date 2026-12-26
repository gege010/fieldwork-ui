export function Menu({
  label,
  items,
}: {
  label: string;
  items: { title: string; href: string }[];
}) {
  return (
    <details className="ul-menu">
      <summary>{label}</summary>
      <ul>
        {items.map(({ title, href }) => (
          <li key={href}>
            <a href={href}>{title}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
