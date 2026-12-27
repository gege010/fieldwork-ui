import { useEffect, useRef, useState } from "react";
import type { Children, MenuEntry } from "./types.js";
import { MenuList } from "./MenuList.js";
/** Right click, or the menu key, on an area. Offer the same commands somewhere visible too. */
export function ContextMenu({
  label,
  items,
  children,
}: Children & { label: string; items: MenuEntry[] }) {
  const ref = useRef<HTMLDivElement>(null),
    [at, set] = useState<{ x: number; y: number } | null>(null);
  const close = () => {
    set(null);
    ref.current?.focus();
  };
  useEffect(() => {
    if (!at) return;
    const menu = ref.current?.querySelector<HTMLElement>("[role=menu]");
    menu?.querySelector<HTMLElement>('[role^="menuitem"]')?.focus();
    const out = (e: Event) => {
      if (!menu?.contains(e.target as globalThis.Node)) set(null);
    };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, [at]);
  return (
    <div
      className="ul-context"
      role="group"
      aria-label={label}
      tabIndex={0}
      ref={ref}
      onContextMenu={(e) => {
        e.preventDefault();
        const box = e.currentTarget.getBoundingClientRect(),
          inside = (v: number, size: number, menu: number) =>
            Math.max(0, Math.min(v, size - menu));
        // The keyboard menu key reports no pointer position, so open at the corner.
        set({
          x: e.button === 2 ? inside(e.clientX - box.left, box.width, 224) : 16,
          y: e.button === 2 ? Math.max(0, e.clientY - box.top) : 16,
        });
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && at) close();
      }}
    >
      {children}
      <div
        className="ul-context-at"
        hidden={!at}
        style={at ? { left: at.x, top: at.y } : undefined}
      >
        <MenuList label={label} items={items} onDone={close} />
      </div>
    </div>
  );
}
