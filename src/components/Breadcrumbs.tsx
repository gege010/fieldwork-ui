export function Breadcrumbs({
  items,
  label = "Breadcrumb",
}: {
  items: { title: string; href: string }[];
  label?: string;
}) {
  return (
    <nav className="ul-crumb" aria-label={label}>
      {items.map(({ title, href }, i) => (
        <a
          key={href}
          aria-current={i === items.length - 1 ? "page" : undefined}
          href={href}
        >
          {title}
        </a>
      ))}
    </nav>
  );
}
