import { useRef, useState, type ReactNode as Node } from "react";
/** A row that snaps as you swipe, with buttons for everyone else. It never moves on its own. */
export function Carousel({
  label,
  slides,
  previous = "Previous",
  next = "Next",
}: {
  label: string;
  slides: Node[];
  previous?: string;
  next?: string;
}) {
  const ref = useRef<HTMLUListElement>(null),
    [at, set] = useState(0);
  const go = (i: number) => {
    const list = ref.current,
      el = list?.children[i] as HTMLElement | undefined;
    if (!list || !el) return;
    set(i);
    list.scrollTo({ left: el.offsetLeft - list.offsetLeft });
  };
  return (
    <section
      className="ul-carousel"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <ul
        ref={ref}
        tabIndex={0}
        aria-label={label}
        onScrollEnd={(e) => {
          const list = e.currentTarget,
            gaps = [...list.children].map((c) =>
              Math.abs(
                (c as HTMLElement).offsetLeft -
                  list.offsetLeft -
                  list.scrollLeft,
              ),
            );
          // At the far end several slides are visible; keep the one the buttons chose.
          if (list.scrollLeft + list.clientWidth < list.scrollWidth - 2)
            set(gaps.indexOf(Math.min(...gaps)));
        }}
      >
        {slides.map((s, i) => (
          <li key={i} aria-label={`${i + 1} of ${slides.length}`}>
            {s}
          </li>
        ))}
      </ul>
      <div className="ul-row">
        <span role="status" className="ul-muted">
          {at + 1} of {slides.length}
        </span>
        <div className="ul-group" role="group" aria-label="Slides">
          <button
            type="button"
            className="ul-button"
            data-variant="secondary"
            disabled={at === 0}
            onClick={() => go(at - 1)}
          >
            {previous}
          </button>
          <button
            type="button"
            className="ul-button"
            data-variant="secondary"
            disabled={at === slides.length - 1}
            onClick={() => go(at + 1)}
          >
            {next}
          </button>
        </div>
      </div>
    </section>
  );
}
