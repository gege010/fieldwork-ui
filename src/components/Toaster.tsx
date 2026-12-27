import { useEffect, useRef, useState } from "react";
import type { Tone } from "./types.js";
type Note = {
  title: string;
  body?: string;
  tone?: Tone;
  action?: string;
  onAction?: () => void;
};
/** Stacks short messages. Mount one per app, then from anywhere call
 *  document.dispatchEvent(new CustomEvent("ul-toast", { detail: { title: "Saved" } })). */
export function Toaster({
  label = "Notifications",
  notes: initial = [],
  seconds = 6,
  dismiss = "Dismiss",
}: {
  label?: string;
  notes?: Note[];
  /** Messages with an action, and negative ones, stay until dismissed. */
  seconds?: number;
  dismiss?: string;
}) {
  const next = useRef(initial.length),
    [held, hold] = useState(false),
    [notes, set] = useState(() =>
      initial.map((n, key) => ({ ...n, key, left: Infinity })),
    );
  useEffect(() => {
    const add = (e: Event) => {
      const n = (e as CustomEvent<Note>).detail;
      if (!n?.title) return;
      const stays = n.action || n.tone === "negative";
      set((all) =>
        [
          ...all,
          { ...n, key: next.current++, left: stays ? Infinity : seconds },
        ].slice(-4),
      );
    };
    document.addEventListener("ul-toast", add);
    return () => document.removeEventListener("ul-toast", add);
  }, [seconds]);
  const timed = notes.some((n) => n.left < Infinity);
  useEffect(() => {
    if (held || !timed) return;
    const t = setInterval(
      () =>
        set((all) =>
          all
            .map((n) => ({ ...n, left: n.left - 1 }))
            .filter((n) => n.left > 0),
        ),
      1000,
    );
    return () => clearInterval(t);
  }, [held, timed]);
  const drop = (key: number) => set((all) => all.filter((n) => n.key !== key));
  return (
    <section
      className="ul-toaster"
      aria-label={label}
      data-seconds={seconds}
      data-dismiss={dismiss}
      onMouseEnter={() => hold(true)}
      onMouseLeave={() => hold(false)}
      onFocus={() => hold(true)}
      onBlur={() => hold(false)}
    >
      <ol aria-live="polite">
        {notes.map((n) => (
          <li key={n.key} className="ul-toast" data-tone={n.tone ?? "neutral"}>
            <div>
              <strong>{n.title}</strong>
              {n.body && <div>{n.body}</div>}
            </div>
            {n.action && (
              <button
                type="button"
                className="ul-button"
                data-variant="secondary"
                onClick={() => {
                  drop(n.key);
                  n.onAction?.();
                }}
              >
                {n.action}
              </button>
            )}
            <button
              type="button"
              className="ul-button"
              data-variant="quiet"
              onClick={() => drop(n.key)}
            >
              {dismiss}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
