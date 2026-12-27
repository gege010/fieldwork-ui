import { useEffect, useId, useRef, useState } from "react";
import { DAYS, MONTHS, add, iso, parse, weeks } from "./dates.js";
import { useDismiss } from "./focus.js";
/** Two dates typed in or picked on one calendar. The later date always becomes the end. */
export function DateRangePicker({
  label,
  start: from = "",
  end: to = "",
  startLabel = "Start",
  endLabel = "End",
  hint = "Format: YYYY-MM-DD",
  onChange,
}: {
  label: string;
  start?: string;
  end?: string;
  startLabel?: string;
  endLabel?: string;
  hint?: string;
  /** Called when both dates are valid and in order. */
  onChange?: (start: string, end: string) => void;
}) {
  const id = useId(),
    pop = useDismiss<HTMLDetailsElement>(),
    grid = useRef<HTMLTableElement>(null),
    [range, setRange] = useState([from, to]),
    [focus, setFocus] = useState(parse(from) ? from : iso(new Date())),
    [moved, setMoved] = useState(false);
  const [start, end] = range,
    f = parse(focus)!,
    year = f.getUTCFullYear(),
    month = f.getUTCMonth(),
    title = `${MONTHS[month]} ${year}`,
    wrong = !!parse(start) && !!parse(end) && end < start;
  useEffect(() => {
    if (moved)
      grid.current
        ?.querySelector<HTMLButtonElement>(`[data-date="${focus}"]`)
        ?.focus();
  }, [focus, moved]);
  const update = (a: string, b: string) => {
    setRange([a, b]);
    if (parse(a) && parse(b) && a <= b) onChange?.(a, b);
  };
  const choose = (d: string) => {
    setFocus(d);
    if (!parse(start) || parse(end)) return update(d, "");
    if (d < start) update(d, start);
    else update(start, d);
    if (pop.current) pop.current.open = false;
    pop.current?.querySelector("summary")?.focus();
  };
  const shift = (n: number) => {
    setMoved(false);
    setFocus(iso(new Date(Date.UTC(year, month + n, 1))));
  };
  const field = (i: 0 | 1, text: string) => (
    <label className="ul-field">
      {text}
      <input
        value={range[i]}
        inputMode="numeric"
        placeholder="YYYY-MM-DD"
        aria-describedby={id + "h"}
        aria-invalid={wrong || undefined}
        onChange={(e) => {
          const v = e.target.value;
          if (parse(v)) setFocus(v);
          if (i) update(start, v);
          else update(v, end);
        }}
      />
    </label>
  );
  return (
    <fieldset className="ul-date ul-range">
      <legend>{label}</legend>
      {field(0, startLabel)}
      {field(1, endLabel)}
      <details className="ul-popover" data-ul-dismiss="" ref={pop}>
        <summary aria-label={`Choose ${label.toLowerCase()}`}>Calendar</summary>
        <div
          role="group"
          aria-label={label}
          className="ul-cal"
          data-view={focus.slice(0, 7)}
        >
          <div className="ul-cal-head">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => shift(-1)}
            >
              <span aria-hidden="true">‹</span>
            </button>
            <strong aria-live="polite">{title}</strong>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => shift(1)}
            >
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
                  {w.map((d, j) => (
                    <td
                      key={j}
                      data-between={
                        (d && start && end && d > start && d < end) || undefined
                      }
                    >
                      {d && (
                        <button
                          type="button"
                          data-date={d}
                          tabIndex={d === focus ? 0 : -1}
                          aria-pressed={d === start || d === end}
                          aria-label={`${+d.slice(8)} ${title}`}
                          onClick={() => choose(d)}
                          onKeyDown={(e) => {
                            const step = (
                              {
                                ArrowLeft: -1,
                                ArrowRight: 1,
                                ArrowUp: -7,
                                ArrowDown: 7,
                              } as Record<string, number>
                            )[e.key];
                            if (!step) return;
                            e.preventDefault();
                            setMoved(true);
                            setFocus(add(d, step));
                          }}
                        >
                          {+d.slice(8)}
                        </button>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <small id={id + "h"} role={wrong ? "alert" : undefined}>
        {wrong ? "The end date is before the start date" : hint}
      </small>
    </fieldset>
  );
}
