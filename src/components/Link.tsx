export function Link({
  href,
  children,
  back = false,
  newTab = false,
}: {
  href: string;
  children: string;
  back?: boolean;
  newTab?: boolean;
}) {
  return (
    <a
      className="ul-route"
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {back && <span aria-hidden="true">← </span>}
      {children}
      {newTab && " (opens in new tab)"}
    </a>
  );
}
