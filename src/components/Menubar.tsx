import type { MenuEntry } from "./types.js";
import { useDismiss } from "./focus.js";
import { MenuList } from "./MenuList.js";
/** Desktop-style menus for editors. Left and right arrows move between menus. */
export function Menubar({
  label,
  menus,
}: {
  label: string;
  menus: { title: string; items: MenuEntry[] }[];
}) {
  const ref = useDismiss<HTMLDivElement>();
  return (
    <div
      className="ul-menubar"
      role="menubar"
      aria-label={label}
      data-ul-dismiss=""
      ref={ref}
      onKeyDown={(e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        const all = [...e.currentTarget.querySelectorAll("details")],
          i = all.findIndex((d) => d.contains(document.activeElement)),
          next = all[(i + step + all.length) % all.length],
          open = all[i]?.open;
        e.preventDefault();
        if (open) all[i].open = false;
        next.querySelector("summary")?.focus();
        if (open) next.open = true;
      }}
    >
      {menus.map((m, i) => (
        <details
          key={m.title}
          className="ul-action-menu"
          onToggle={(e) => {
            const d = e.currentTarget;
            if (!d.open) return;
            for (const other of ref.current?.querySelectorAll("details") ?? [])
              if (other !== d) other.open = false;
            d.querySelector<HTMLElement>(
              '[role^="menuitem"][tabindex="-1"]:not(summary)',
            )?.focus();
          }}
        >
          <summary role="menuitem" aria-haspopup="menu" tabIndex={i ? -1 : 0}>
            {m.title}
          </summary>
          <MenuList
            label={m.title}
            items={m.items}
            onDone={() => {
              const d = ref.current?.querySelectorAll("details")[i];
              if (!d) return;
              d.open = false;
              d.querySelector("summary")?.focus();
            }}
          />
        </details>
      ))}
    </div>
  );
}
