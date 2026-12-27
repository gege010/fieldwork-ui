export function Identifier({
  service,
  owner,
  href,
  policies,
}: {
  service: string;
  owner: string;
  href: string;
  policies: { title: string; href: string }[];
}) {
  return (
    <section className="ul-inset" aria-label={service}>
      <div>
        {service} · Maintained by <a href={href}>{owner}</a>
      </div>
      <nav className="ul-row" aria-label={`${service} policies`}>
        {policies.map((p) => (
          <a key={p.href} href={p.href}>
            {p.title}
          </a>
        ))}
      </nav>
    </section>
  );
}
