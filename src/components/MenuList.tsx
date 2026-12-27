// The list inside ActionMenu, ContextMenu and Menubar.
import type { MenuEntry } from "./types.js";
import { rove } from "./focus.js";
export function MenuList({
  label,
  items,
  onDone,
}: {
  label: string;
  items: MenuEntry[];
  onDone: () => void;
}) {
  return (
    <div
      role="menu"
      aria-label={label}
      className="ul-actions"
      onKeyDown={(e) =>
        rove(e, '[role^="menuitem"]:not([aria-disabled="true"])', "y")
      }
    >
      {items.map((item, i) => {
        if (item === "-") return <hr key={i} />;
        const body = (
            <>
              <span>{item.label}</span>
              {item.shortcut && <kbd>{item.shortcut}</kbd>}
            </>
          ),
          shared = { tabIndex: -1, "data-danger": item.danger || undefined };
        if (item.href)
          return (
            <a
              key={i}
              role="menuitem"
              href={item.href}
              {...shared}
              onClick={onDone}
            >
              {body}
            </a>
          );
        return (
          <button
            key={i}
            type="button"
            role={item.checked === undefined ? "menuitem" : "menuitemcheckbox"}
            aria-checked={item.checked}
            aria-disabled={item.disabled || undefined}
            {...shared}
            onClick={() => {
              if (item.disabled) return;
              onDone();
              item.onSelect?.();
            }}
          >
            {body}
          </button>
        );
      })}
    </div>
  );
}
