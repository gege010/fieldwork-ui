import { useEffect, useId, useRef, useState } from "react";
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const iso = (d: Date) => d.toISOString().slice(0, 10);
const parse = (s: string) => {
  const d = new Date(s + "T00:00:00Z");
  return Number.isNaN(d.getTime()) ? null : d;
};
const add = (s: string, days: number) => {
  const d = parse(s)!;
  d.setUTCDate(d.getUTCDate() + days);
  return iso(d);
};
/** Weeks of a month, Monday first, as ISO dates or null for padding. */
function weeks(year: number, month: number) {
  const first = new Date(Date.UTC(year, month, 1)),
    pad = (first.getUTCDay() + 6) % 7,
    count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate(),
    cells: (string | null)[] = Array(pad).fill(null);
  for (let d = 1; d <= count; d++) cells.push(iso(new Date(Date.UTC(year, month, d))));
  while (cells.length % 7) cells.push(null);
  const out = [];
  for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
  return out;
}
export function DatePicker({
  label,
  value: initial,
  hint = "Format: YYYY-MM-DD",
  onChange,
}: {
  label: string;
  value?: string;
  hint?: string;
  onChange?: (value: string) => void;
}) {
  const id = useId(),
    pop = useRef<HTMLDetailsElement>(null),
    grid = useRef<HTMLTableElement>(null),
    start = initial && parse(initial) ? initial : iso(new Date()),
    [value, setValue] = useState(initial ?? ""),
    [focus, setFocus] = useState(start),
    [moved, setMoved] = useState(false);
  const f = parse(focus)!,
    year = f.getUTCFullYear(),
    month = f.getUTCMonth(),
    title = `${MONTHS[month]} ${year}`;
  useEffect(() => {
    if (moved) grid.current?.querySelector<HTMLButtonElement>(`[data-date="${focus}"]`)?.focus();
  }, [focus, moved]);
  const choose = (d: string) => {
    setValue(d);
    setFocus(d);
    onChange?.(d);
    if (pop.current) pop.current.open = false;
    pop.current?.querySelector("summary")?.focus();
  };
  const shift = (months: number) => {
    const d = new Date(Date.UTC(year, month + months, 1));
    setMoved(false);
    setFocus(iso(d));
  };
  return (
    <div className="ul-date">
      <label className="ul-field">
        {label}
        <input
          value={value}
          inputMode="numeric"
          placeholder="YYYY-MM-DD"
          aria-describedby={id + "h"}
          onChange={(e) => {
            setValue(e.target.value);
            if (parse(e.target.value)) setFocus(e.target.value);
          }}
        />
        <small id={id + "h"}>{hint}</small>
      </label>
      <details className="ul-popover" ref={pop}>
        <summary aria-label={`Choose ${label.toLowerCase()}`}>Calendar</summary>
        <div role="group" aria-label={label} className="ul-cal" data-view={iso(f).slice(0, 7)}>
          <div className="ul-cal-head">
            <button type="button" aria-label="Previous month" onClick={() => shift(-1)}>
              <span aria-hidden="true">‹</span>
            </button>
            <strong aria-live="polite">{title}</strong>
            <button type="button" aria-label="Next month" onClick={() => shift(1)}>
              <span aria-hidden="true">›</span>
            </button>
          </div>
          <table role="grid" aria-label={title} ref={grid}>
            <thead>
              <tr>
                {DAYS.map((d) => (
                  <th scope="col" abbr={d} key={d}>
                    {d.slice(0, 2)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks(year, month).map((w, i) => (
                <tr key={i}>
                  {w.map((d, j) =>
                    d ? (
                      <td key={j}>
                        <button
                          type="button"
                          data-date={d}
                          tabIndex={d === focus ? 0 : -1}
                          aria-pressed={d === value}
                          aria-label={`${+d.slice(8)} ${MONTHS[month]} ${year}`}
                          onClick={() => choose(d)}
                          onKeyDown={(e) => {
                            const step = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 } as Record<string, number>)[e.key];
                            if (step) {
                              e.preventDefault();
                              setMoved(true);
                              setFocus(add(d, step));
                            }
                          }}
                        >
                          {+d.slice(8)}
                        </button>
                      </td>
                    ) : (
                      <td key={j} />
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
