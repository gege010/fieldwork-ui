/** Several customer quotes. Use real words with a name and role you may publish. */
export function Testimonials({
  title,
  quotes,
}: {
  title: string;
  /** The first quote is set larger. */
  quotes: { quote: string; name: string; role: string }[];
}) {
  return (
    <section className="ul-quotes">
      <h2>{title}</h2>
      <div>
        {quotes.map((q) => (
          <figure key={q.name}>
            <blockquote>{q.quote}</blockquote>
            <figcaption>
              <strong>{q.name}</strong>
              <small>{q.role}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
