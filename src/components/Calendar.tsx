import { DAYS, MONTHS, weeks } from "./dates.js";
/** A read-only month, Monday first. For a selectable date use DatePicker. */
export function Calendar({
  month,
  events = [],
}: {
  month: string;
  events?: { date: string; title: string; href: string }[];
}) {
  if (!/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(month))
    throw new RangeError("Use YYYY-MM (1000–9999)");
  const [year, m] = month.split("-").map(Number);
  const rows = weeks(year, m - 1);
  const days = new Set(rows.flat());
  const agenda = events
    .filter((e) => days.has(e.date))
    .sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div className="ul-month">
      <table>
        <caption>
          {MONTHS[m - 1]} {year}
        </caption>
        <thead>
          <tr>
            {DAYS.map((day) => (
              <th key={day} scope="col">
                <abbr title={day}>{day.slice(0, 2)}</abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((date, j) => (
                <td key={j}>
                  {date && (
                    <time
                      dateTime={date}
                      data-event={agenda.some((e) => e.date === date)}
                    >
                      {Number(date.slice(-2))}
                    </time>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {agenda.length > 0 && (
        <ul>
          {agenda.map(({ date, href, title }, i) => (
            <li key={i}>
              <time dateTime={date}>{date}</time> · <a href={href}>{title}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
