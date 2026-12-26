export function Timeline({
  events,
}: {
  events: { date: string; title: string }[];
}) {
  return (
    <ol className="ul-timeline">
      {events.map(({ date, title }, i) => (
        <li key={i}>
          <small>{date}</small>
          {title}
        </li>
      ))}
    </ol>
  );
}
