import type { ReactNode as Node } from "react";
import type { Children } from "./types.js";
/** One turn in a conversation. `mine` puts it on the reader's side. */
export function Message({
  from,
  mine = false,
  time,
  note,
  actions,
  children,
}: Children & {
  from: string;
  mine?: boolean;
  time?: string;
  note?: string;
  actions?: Node;
}) {
  return (
    <article
      className="ul-message"
      data-mine={mine || undefined}
      aria-label={`${from}${time ? `, ${time}` : ""}`}
    >
      <header>
        <strong>{from}</strong>
        {time && <small>{time}</small>}
      </header>
      <div>{children}</div>
      {(note || actions) && (
        <footer>
          {note && <small>{note}</small>}
          {actions}
        </footer>
      )}
    </article>
  );
}
