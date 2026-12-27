/** A pass or booking with a tear-off stub. */
export function Ticket({
  title,
  meta,
  fields,
  stub,
  code,
}: {
  title: string;
  meta?: string;
  fields: { label: string; value: string }[];
  stub: string;
  code: string;
}) {
  return (
    <article className="ul-ticket">
      <div className="ul-ticket-main">
        {meta && <small>{meta}</small>}
        <h3>{title}</h3>
        <dl>
          {fields.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="ul-ticket-stub">
        <span>{stub}</span>
        <strong>{code}</strong>
      </div>
    </article>
  );
}
