import type { MenuEntry } from "./types.js";
import { useDismiss } from "./focus.js";
import { MenuList } from "./MenuList.js";
/** Commands behind one button. For a list of page links use Menu. */
export function ActionMenu({
  label,
  items,
  align = "start",
}: {
  label: string;
  items: MenuEntry[];
  align?: "start" | "end";
}) {
  const ref = useDismiss<HTMLDetailsElement>();
  return (
    <details
      className="ul-menu ul-action-menu"
      data-ul-dismiss=""
      data-align={align}
      ref={ref}
      onToggle={(e) => {
        if (e.currentTarget.open)
          e.currentTarget
            .querySelector<HTMLElement>('[role^="menuitem"]')
            ?.focus();
      }}
    >
      <summary aria-haspopup="menu">{label}</summary>
      <MenuList
        label={label}
        items={items}
        onDone={() => {
          if (!ref.current) return;
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }}
      />
    </details>
  );
}
