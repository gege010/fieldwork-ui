import { useState } from "react";
export function DataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: (string | number)[][];
}) {
  const [sort, set] = useState({ i: -1, dir: 1 });
  const numeric =
    sort.i >= 0 &&
    rows.every((row) => {
      const value = row[sort.i];
      return String(value).trim() !== "" && Number.isFinite(Number(value));
    });
  const ordered =
    sort.i < 0
      ? rows
      : [...rows].sort((a, b) => {
          const x = a[sort.i],
            y = b[sort.i];
          return (
            sort.dir *
            (numeric
              ? Number(x) - Number(y)
              : String(x).localeCompare(String(y), undefined, {
                  numeric: true,
                }))
          );
        });
  return (
    <div className="ul-table" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={i}
                scope="col"
                aria-sort={
                  sort.i === i
                    ? sort.dir === 1
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                <button
                  type="button"
                  onClick={() => set({ i, dir: sort.i === i ? -sort.dir : 1 })}
                >
                  {c}{" "}
                  <span aria-hidden="true">
                    {sort.i === i ? (sort.dir === 1 ? "↑" : "↓") : "↕"}
                  </span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordered.length ? (
            ordered.map((row, i) => (
              <tr key={i}>
                {row.map((v, j) => (
                  <td key={j}>{v}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length}>No results</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
