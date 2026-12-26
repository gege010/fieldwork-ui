export function FeatureList({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <dl className="ul-features">
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}
