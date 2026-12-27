export function TaskList({
  label,
  tasks,
}: {
  label: string;
  tasks: { title: string; status: string; href?: string }[];
}) {
  return (
    <ol className="ul-tasks" aria-label={label}>
      {tasks.map(({ title, status, href }, i) => (
        <li key={i}>
          {href ? <a href={href}>{title}</a> : <span>{title}</span>}
          <strong>{status}</strong>
        </li>
      ))}
    </ol>
  );
}
