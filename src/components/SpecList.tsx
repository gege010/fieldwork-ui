/** Product specifications joined to their values by dotted leaders. */
export function SpecList({
  label,
  items,
}: {
  label?: string;
  items: { label: string; value: string }[];
}) {
  return (
    <dl className="ul-specs" aria-label={label}>
      {items.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
