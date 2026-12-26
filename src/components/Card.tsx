import type { ReactNode as Node } from "react";
export function Card({
  title,
  description,
  meta,
  media,
  footer,
  href,
  variant = "outline",
  children,
}: {
  title: string;
  description?: Node;
  meta?: Node;
  media?: Node;
  footer?: Node;
  href?: string;
  variant?: "outline" | "raised" | "tint" | "ghost";
  children?: Node;
}) {
  return (
    <article className="ul-card" data-variant={variant}>
      {media && <div className="ul-card-media">{media}</div>}
      <div className="ul-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        {meta && <small>{meta}</small>}
        {description && <p>{description}</p>}
        {children}
      </div>
      {footer && <footer>{footer}</footer>}
    </article>
  );
}
