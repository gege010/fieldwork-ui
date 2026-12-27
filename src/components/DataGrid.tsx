import { useState, type ReactNode as Node } from "react";
/** A working table: filter, sort, select and page through rows in the browser.
 *  Every row stays in the page, so use server paging beyond a few thousand. */
export function DataGrid({
  caption,
  columns,
  rows,
  pageSize = 10,
  selectable = false,
  filter = "Filter rows",
  actions,
  onSelectionChange,
}: {
  caption: string;
  columns: { title: string; numeric?: boolean }[];
  /** `id` identifies the row; `cells` line up with the columns. */
  rows: { id: string; cells: (string | number)[] }[];
  pageSize?: number;
  selectable?: boolean;
  /** Label of the filter box. */
  filter?: string;
  /** Controls shown while rows are selected. */
  actions?: Node;
  onSelectionChange?: (ids: string[]) => void;
}) {
  const [q, setQ] = useState(""),
    [sort, setSort] = useState({ i: -1, dir: 1 }),
    [page, setPage] = useState(0),
    [picked, setPicked] = useState<string[]>([]);
  const words = q.trim().toLowerCase(),
    found = rows.filter((r) => r.cells.join(" ").toLowerCase().includes(words));
  if (sort.i >= 0) {
    const { i, dir } = sort;
    found.sort((a, b) =>
      columns[i].numeric
        ? dir * (Number(a.cells[i]) - Number(b.cells[i]))
        : dir *
          String(a.cells[i]).localeCompare(String(b.cells[i]), "en", {
            numeric: true,
          }),
    );
  }
  const pages = Math.max(1, Math.ceil(found.length / pageSize)),
    at = Math.min(page, pages - 1),
    visible = new Set(
      found.slice(at * pageSize, (at + 1) * pageSize).map((r) => r.id),
    ),
    order = [...found, ...rows.filter((r) => !found.includes(r))],
    chosen = picked.filter((id) => rows.some((r) => r.id === id)),
    all = visible.size > 0 && [...visible].every((id) => chosen.includes(id));
  const pick = (ids: string[]) => {
    setPicked(ids);
    onSelectionChange?.(ids);
  };
  return (
    <section
      className="ul-grid-table"
      aria-label={caption}
      data-page-size={pageSize}
    >
      <div className="ul-grid-bar">
        <label className="ul-field">
          <span className="ul-sr">{filter}</span>
          <input
            type="search"
            placeholder={filter}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
          />
        </label>
        {selectable && (
          <div className="ul-grid-actions" hidden={!chosen.length}>
            <span role="status">{chosen.length} selected</span>
            {actions}
          </div>
        )}
      </div>
      <div
        className="ul-table"
        role="region"
        aria-label={`${caption} rows`}
        tabIndex={0}
      >
        <table>
          <caption>{caption}</caption>
          <thead>
            <tr>
              {selectable && (
                <th scope="col">
                  <span className="ul-check">
                    <input
                      type="checkbox"
                      aria-label="Select all rows on this page"
                      checked={all}
                      onChange={() =>
                        pick(
                          all
                            ? chosen.filter((id) => !visible.has(id))
                            : [...new Set([...chosen, ...visible])],
                        )
                      }
                    />
                  </span>
                </th>
              )}
              {columns.map((c, i) => {
                const on = sort.i === i;
                return (
                  <th
                    key={c.title}
                    scope="col"
                    data-numeric={c.numeric || undefined}
                    aria-sort={
                      on
                        ? sort.dir === 1
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                  >
                    <button
                      type="button"
                      data-ul-grid-sort=""
                      onClick={() => setSort({ i, dir: on ? -sort.dir : 1 })}
                    >
                      {c.title}{" "}
                      <span aria-hidden="true">
                        {on ? (sort.dir === 1 ? "↑" : "↓") : "↕"}
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {order.map((r) => (
              <tr
                key={r.id}
                data-id={r.id}
                hidden={!visible.has(r.id)}
                data-selected={chosen.includes(r.id) || undefined}
              >
                {selectable && (
                  <td>
                    <span className="ul-check">
                      <input
                        type="checkbox"
                        aria-label={`Select ${r.cells[0]}`}
                        checked={chosen.includes(r.id)}
                        onChange={() =>
                          pick(
                            chosen.includes(r.id)
                              ? chosen.filter((x) => x !== r.id)
                              : [...chosen, r.id],
                          )
                        }
                      />
                    </span>
                  </td>
                )}
                {r.cells.map((v, i) => (
                  <td key={i} data-numeric={columns[i]?.numeric || undefined}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="ul-grid-none" hidden={found.length > 0}>
          No rows match. Clear the filter to see all {rows.length}.
        </p>
      </div>
      <div className="ul-row">
        <span role="status" className="ul-muted">
          {found.length} rows, page {at + 1} of {pages}
        </span>
        <div className="ul-group" role="group" aria-label="Pages">
          <button
            type="button"
            className="ul-button"
            data-variant="secondary"
            disabled={at === 0}
            onClick={() => setPage(at - 1)}
          >
            Previous
          </button>
          <button
            type="button"
            className="ul-button"
            data-variant="secondary"
            disabled={at >= pages - 1}
            onClick={() => setPage(at + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
