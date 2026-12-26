import { useId, useState } from "react";
export function Combobox({
  label,
  options,
  hint,
  placeholder,
  onSelect,
}: {
  label: string;
  options: string[];
  hint?: string;
  placeholder?: string;
  onSelect?: (value: string) => void;
}) {
  const id = useId(),
    [q, setQ] = useState(""),
    [open, setOpen] = useState(false),
    [active, setActive] = useState(0);
  const shown = options.filter((o) =>
    o.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const pick = (v: string) => {
    setQ(v);
    setOpen(false);
    onSelect?.(v);
  };
  return (
    <div className="ul-combo">
      <label className="ul-field">
        {label}
        <input
          role="combobox"
          aria-expanded={open && shown.length > 0}
          aria-controls={id + "l"}
          aria-autocomplete="list"
          aria-activedescendant={
            open && shown[active] ? `${id}o${active}` : undefined
          }
          aria-describedby={hint ? id + "h" : undefined}
          autoComplete="off"
          placeholder={placeholder}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setOpen(true);
              const n = shown.length || 1;
              setActive((a) => (a + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
            } else if (e.key === "Enter" && open && shown[active]) {
              e.preventDefault();
              pick(shown[active]);
            } else if (e.key === "Escape") setOpen(false);
          }}
        />
        {hint && <small id={id + "h"}>{hint}</small>}
      </label>
      <ul
        role="listbox"
        id={id + "l"}
        aria-label={label}
        hidden={!open || shown.length === 0}
      >
        {shown.map((o, i) => (
          <li
            role="option"
            id={`${id}o${i}`}
            key={o}
            aria-selected={i === active}
            onMouseDown={(e) => {
              e.preventDefault();
              pick(o);
            }}
          >
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}
