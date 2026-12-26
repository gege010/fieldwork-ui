import { useId, useState, type ReactNode as Node } from "react";
export function Tabs({
  label,
  items,
}: {
  label: string;
  items: { title: string; body: Node }[];
}) {
  const [active, set] = useState(0),
    id = useId();
  const selected = Math.min(active, items.length - 1);
  return (
    <div>
      <div className="ul-tabs" role="tablist" aria-label={label}>
        {items.map(({ title }, i) => (
          <button
            type="button"
            key={i}
            id={id + i}
            aria-controls={id + "p" + i}
            role="tab"
            tabIndex={selected === i ? 0 : -1}
            aria-selected={selected === i}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              const n = items.length;
              const j = (
                {
                  ArrowRight: (i + 1) % n,
                  ArrowLeft: (i + n - 1) % n,
                  Home: 0,
                  End: n - 1,
                } as Record<string, number>
              )[e.key];
              if (typeof j === "number") {
                e.preventDefault();
                set(j);
                document.getElementById(id + j)?.focus();
              }
            }}
          >
            {title}
          </button>
        ))}
      </div>
      {items.map(({ body }, i) => (
        <div
          key={i}
          role="tabpanel"
          className="ul-panel"
          tabIndex={0}
          hidden={i !== selected}
          id={id + "p" + i}
          aria-labelledby={id + i}
        >
          {body}
        </div>
      ))}
    </div>
  );
}
