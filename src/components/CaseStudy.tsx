import type { Children } from "./types.js";
export function CaseStudy({
  category,
  title,
  href,
  link,
  children,
}: Children & { category: string; title: string; href: string; link: string }) {
  return (
    <article className="ul-case">
      <small>{category}</small>
      <h2>{title}</h2>
      <div>{children}</div>
      <a href={href}>
        {link} <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}
