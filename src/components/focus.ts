// Keyboard and dismissal helpers shared by the menu-like components.
import { useEffect, useRef, type KeyboardEvent as Key } from "react";
/** Move focus between matching children with arrows, Home, End or a first letter. */
export function rove(e: Key<HTMLElement>, selector: string, axis: "x" | "y") {
  const all = [...e.currentTarget.querySelectorAll<HTMLElement>(selector)],
    i = all.indexOf(document.activeElement as HTMLElement),
    [back, forward] =
      axis === "x" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
  let to: HTMLElement | undefined;
  if (e.key === forward) to = all[(i + 1) % all.length];
  else if (e.key === back) to = all.at(i < 1 ? -1 : i - 1);
  else if (e.key === "Home") to = all[0];
  else if (e.key === "End") to = all.at(-1);
  else if (axis === "y" && /^\S$/.test(e.key) && !e.ctrlKey && !e.metaKey)
    to = [...all.slice(i + 1), ...all.slice(0, i + 1)].find((x) =>
      x.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()),
    );
  if (!to) return;
  e.preventDefault();
  e.stopPropagation();
  to.focus();
}
/** Close any open <details> inside the element on outside click or Escape. */
export function useDismiss<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const open = () => {
      const el = ref.current;
      if (!el) return [];
      return [el, ...el.querySelectorAll("details")].filter(
        (d): d is T & HTMLDetailsElement =>
          d instanceof HTMLDetailsElement && d.open,
      );
    };
    const click = (e: MouseEvent) => {
      for (const d of open()) {
        // The phone menu's panel sits beside its <details>, so test the whole bar.
        const area = d.matches(".ul-nav-small") ? ref.current : d;
        if (area && !e.composedPath().includes(area)) d.open = false;
      }
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      for (const d of open()) {
        const inside = d.contains(document.activeElement);
        d.open = false;
        if (inside) d.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, []);
  return ref;
}
