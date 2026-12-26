export function Pagination({
  page,
  total,
  href,
  label = "Pages",
  previous = "Previous",
  next = "Next",
}: {
  page: number;
  total: number;
  href: (page: number) => string;
  label?: string;
  previous?: string;
  next?: string;
}) {
  const current = Math.min(Math.max(1, page), Math.max(1, total));
  // First, last, and the pages around the current one; gaps become an ellipsis.
  const shown = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
  return (
    <nav className="ul-pages" aria-label={label}>
      <ul>
        <li>
          {current > 1 ? (
            <a href={href(current - 1)}>{previous}</a>
          ) : (
            <span aria-disabled="true">{previous}</span>
          )}
        </li>
        {shown.map((p, i) => (
          <li key={p}>
            {i > 0 && p - shown[i - 1] > 1 && <span aria-hidden="true">…</span>}
            <a href={href(p)} aria-current={p === current ? "page" : undefined}>
              {p}
            </a>
          </li>
        ))}
        <li>
          {current < total ? (
            <a href={href(current + 1)}>{next}</a>
          ) : (
            <span aria-disabled="true">{next}</span>
          )}
        </li>
      </ul>
    </nav>
  );
}
