/** Navigation only. Not a history scrubber or a complete safety flow. */
export function ExitThisPage({
  href,
  label = "Exit this page",
}: {
  href: string;
  label?: string;
}) {
  const url = new URL(href);
  if (url.protocol !== "https:" || url.username || url.password)
    throw new TypeError("Choose a trusted HTTPS destination");
  return (
    <a
      className="ul-button"
      data-variant="danger"
      href={url.href}
      rel="nofollow noreferrer"
      draggable={false}
    >
      {label}
    </a>
  );
}
