/** A grid of rows by columns where darker cells mean more. Built as a table,
 *  so every value is also readable as text. */
export function Heatmap({
  label,
  rows,
  columns,
  values,
  unit = "",
}: {
  label: string;
  rows: string[];
  columns: string[];
  values: number[][];
  unit?: string;
}) {
  const flat = values.flat(),
    max = Math.max(...flat, 1),
    level = (v: number) => (v <= 0 ? 0 : Math.min(4, Math.ceil((v / max) * 4)));
  return (
    <div className="ul-heat">
      <table>
        <caption>{label}</caption>
        <thead>
          <tr>
            <td />
            {columns.map((c, j) => (
              <th scope="col" key={j}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <th scope="row">{r}</th>
              {columns.map((c, j) => {
                const v = values[i]?.[j] ?? 0;
                return (
                  <td key={j} data-level={level(v)} title={`${r} ${c}: ${v}${unit}`}>
                    <span className="ul-sr">
                      {v}
                      {unit}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ul-heat-legend" aria-hidden="true">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <i key={l} data-level={l} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
