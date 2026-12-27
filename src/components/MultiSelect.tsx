import { useId, useState } from "react";
import { useDismiss } from "./focus.js";
/** Pick several values from a long list. The choices stay visible under the control. */
export function MultiSelect({
  label,
  options,
  name,
  placeholder = "Choose",
  filter = "Filter options",
  defaultValue = [],
  onChange,
}: {
  label: string;
  options: string[];
  name?: string;
  placeholder?: string;
  filter?: string;
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
}) {
  const id = useId(),
    ref = useDismiss<HTMLDetailsElement>(),
    [on, set] = useState(defaultValue),
    [q, setQ] = useState("");
  const change = (v: string) => {
    const next = options.filter((o) =>
      o === v ? !on.includes(o) : on.includes(o),
    );
    set(next);
    onChange?.(next);
  };
  const match = (o: string) => o.toLowerCase().includes(q.trim().toLowerCase());
  return (
    <div className="ul-multi">
      <span id={id}>{label}</span>
      <details className="ul-popover" data-ul-dismiss="" ref={ref}>
        <summary aria-labelledby={`${id} ${id}c`}>
          <span id={id + "c"} data-placeholder={placeholder}>
            {on.length ? `${on.length} selected` : placeholder}
          </span>
        </summary>
        <div role="group" aria-labelledby={id}>
          <label className="ul-field">
            <span className="ul-sr">{filter}</span>
            <input
              type="search"
              placeholder={filter}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
          <div className="ul-multi-list">
            {options.map((o) => (
              <label className="ul-check" key={o} hidden={!match(o)}>
                <input
                  type="checkbox"
                  name={name}
                  value={o}
                  checked={on.includes(o)}
                  onChange={() => change(o)}
                />
                {o}
              </label>
            ))}
            <p role="status" hidden={options.some(match)}>
              No matching options
            </p>
          </div>
        </div>
      </details>
      <ul aria-label={`Selected: ${label}`}>
        {on.map((o) => (
          <li key={o}>
            {o}
            <button
              type="button"
              aria-label={`Remove ${o}`}
              data-value={o}
              onClick={() => change(o)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
