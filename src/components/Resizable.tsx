import { useRef, useState, type ReactNode as Node } from "react";
/** Two panes with a divider that drags, or moves with the arrow keys. */
export function Resizable({
  label,
  start,
  end,
  defaultSize = 50,
  min = 20,
  max = 80,
  onChange,
}: {
  /** What the divider changes, for example "Width of the file list". */
  label: string;
  start: Node;
  end: Node;
  /** Size of the first pane in percent. */
  defaultSize?: number;
  min?: number;
  max?: number;
  onChange?: (size: number) => void;
}) {
  const box = useRef<HTMLDivElement>(null),
    [size, set] = useState(defaultSize);
  const move = (v: number) => {
    const next = Math.round(Math.min(max, Math.max(min, v)));
    set(next);
    onChange?.(next);
  };
  return (
    <div
      className="ul-split"
      ref={box}
      style={{
        gridTemplateColumns: `minmax(0, ${size}fr) auto minmax(0, ${100 - size}fr)`,
      }}
    >
      <div>{start}</div>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={label}
        aria-valuenow={size}
        aria-valuemin={min}
        aria-valuemax={max}
        tabIndex={0}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId) || !box.current)
            return;
          const r = box.current.getBoundingClientRect();
          move(((e.clientX - r.left) / r.width) * 100);
        }}
        onKeyDown={(e) => {
          const to = {
            ArrowLeft: size - 5,
            ArrowRight: size + 5,
            Home: min,
            End: max,
          }[e.key];
          if (to === undefined) return;
          e.preventDefault();
          move(to);
        }}
      />
      <div>{end}</div>
    </div>
  );
}
