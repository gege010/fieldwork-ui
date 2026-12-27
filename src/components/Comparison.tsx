import { Fragment, type ReactNode as Node } from "react";
/** Plans or products side by side. true and false become words as well as marks. */
export function Comparison({
  caption,
  columns,
  groups,
  featured,
  yes = "Included",
  no = "Not included",
}: {
  caption: string;
  columns: { title: string; detail?: string; action?: Node }[];
  groups: {
    title: string;
    rows: { label: string; values: (string | boolean)[] }[];
  }[];
  /** Index of the column to emphasise. */
  featured?: number;
  yes?: string;
  no?: string;
}) {
  return (
    <div
      className="ul-table ul-compare"
      role="region"
      aria-label={caption}
      tabIndex={0}
    >
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <td />
            {columns.map((c, i) => (
              <th
                scope="col"
                key={c.title}
                data-on={i === featured || undefined}
              >
                <strong>{c.title}</strong>
                {c.detail && <small>{c.detail}</small>}
                {c.action}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((g) => (
            <Fragment key={g.title}>
              <tr>
                <th scope="colgroup" colSpan={columns.length + 1}>
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={i} data-on={i === featured || undefined}>
                      {typeof v === "boolean" ? (
                        <>
                          <i data-mark={v ? "yes" : "no"} aria-hidden="true" />
                          <span className="ul-sr">{v ? yes : no}</span>
                        </>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
