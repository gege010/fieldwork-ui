import { useEffect, useRef, useState, type ReactNode as Node } from "react";
import type { Children } from "./types.js";
/** Keeps the newest message in view while replies stream in, unless the reader scrolled up. */
export function Conversation({
  label,
  height = "28rem",
  latest = "Jump to latest",
  busy = false,
  footer,
  children,
}: Children & {
  label: string;
  height?: string;
  latest?: string;
  /** Set while a reply is streaming, so screen readers wait for the full text. */
  busy?: boolean;
  /** Usually a PromptBox. */
  footer?: Node;
}) {
  const ref = useRef<HTMLDivElement>(null),
    stuck = useRef(true),
    [away, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const follow = () => {
        if (stuck.current) el.scrollTop = el.scrollHeight;
      },
      sizes = new ResizeObserver(follow),
      nodes = new MutationObserver(follow);
    follow();
    sizes.observe(el);
    nodes.observe(el, { childList: true, subtree: true, characterData: true });
    return () => {
      sizes.disconnect();
      nodes.disconnect();
    };
  }, []);
  return (
    <section className="ul-chat" aria-label={label}>
      <div
        className="ul-chat-log"
        role="log"
        aria-label={label}
        aria-busy={busy}
        tabIndex={0}
        ref={ref}
        style={{ maxHeight: height }}
        onScroll={(e) => {
          const el = e.currentTarget;
          stuck.current = el.scrollHeight - el.scrollTop - el.clientHeight < 32;
          set(!stuck.current);
        }}
      >
        {children}
      </div>
      <button
        type="button"
        className="ul-button ul-chat-latest"
        data-variant="secondary"
        hidden={!away}
        onClick={() => {
          stuck.current = true;
          ref.current?.scrollTo({ top: ref.current.scrollHeight });
        }}
      >
        {latest}
      </button>
      {footer}
    </section>
  );
}
