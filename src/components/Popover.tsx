import { useEffect, useRef, type ReactNode as Node } from "react";
export function Popover({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: Node;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        el.open = false;
        el.querySelector("summary")?.focus();
      } else if (!el.contains(e.target as globalThis.Node)) el.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <details className="ul-popover" ref={ref}>
      <summary>{label}</summary>
      <div role="group" aria-label={title}>
        <strong>{title}</strong>
        {children}
      </div>
    </details>
  );
}
