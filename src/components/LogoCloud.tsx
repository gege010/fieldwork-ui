import type { ReactNode as Node } from "react";
/** Customer or partner marks. Use only names you have permission to show. */
export function LogoCloud({
  title,
  logos,
}: {
  title: string;
  logos: { name: string; mark?: Node; href?: string }[];
}) {
  return (
    <section className="ul-logos" aria-label={title}>
      <p>{title}</p>
      <ul>
        {logos.map((l) => (
          <li key={l.name}>
            {l.href ? (
              <a href={l.href} aria-label={l.mark ? l.name : undefined}>
                {l.mark ?? l.name}
              </a>
            ) : (
              <span
                role={l.mark ? "img" : undefined}
                aria-label={l.mark ? l.name : undefined}
              >
                {l.mark ?? l.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
