import { useEffect, useId, useRef, useState } from "react";
export function CommandPalette({
  label,
  groups,
  onSelect,
}: {
  label: string;
  groups: { title: string; items: string[] }[];
  onSelect?: (command: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId(),
    [q, setQ] = useState(""),
    [active, setActive] = useState(0);
  const match = (s: string) => s.toLowerCase().includes(q.trim().toLowerCase());
  const shown = groups
    .map((g) => ({ ...g, items: g.items.filter(match) }))
    .filter((g) => g.items.length);
  const flat = shown.flatMap((g) => g.items);
  const open = () => {
    setQ("");
    setActive(0);
    ref.current?.showModal();
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  const run = (c: string) => {
    ref.current?.close();
    onSelect?.(c);
  };
  let n = -1;
  return (
    <>
      <button type="button" className="ul-command-trigger" onClick={open}>
        {label}
        <kbd>Ctrl K</kbd>
      </button>
      <dialog className="ul-modal ul-command" ref={ref} aria-label={label}>
        <input
          role="combobox"
          aria-expanded="true"
          aria-controls={id + "l"}
          aria-autocomplete="list"
          aria-label={label}
          aria-activedescendant={flat[active] ? `${id}o${active}` : undefined}
          placeholder="Type a command"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            const len = flat.length || 1;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => (a + (e.key === "ArrowDown" ? 1 : len - 1)) % len);
            } else if (e.key === "Enter" && flat[active]) {
              e.preventDefault();
              run(flat[active]);
            }
          }}
        />
        <div role="listbox" id={id + "l"} aria-label="Commands">
          {shown.map((g) => (
            <div role="group" aria-labelledby={id + g.title} key={g.title}>
              <div className="ul-command-group" id={id + g.title} role="presentation">
                {g.title}
              </div>
              {g.items.map((c) => {
                n++;
                const i = n;
                return (
                  <div
                    role="option"
                    id={`${id}o${i}`}
                    key={c}
                    aria-selected={i === active}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      run(c);
                    }}
                  >
                    {c}
                  </div>
                );
              })}
            </div>
          ))}
          {flat.length === 0 && <p role="status">No matching commands</p>}
        </div>
      </dialog>
    </>
  );
}
