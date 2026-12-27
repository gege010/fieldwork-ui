export function InPageNavigation({
  label,
  sections,
}: {
  label: string;
  sections: { id: string; title: string }[];
}) {
  return (
    <nav className="ul-inset" aria-label={label}>
      <strong>{label}</strong>
      <ul>
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`}>{title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
