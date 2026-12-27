import { Fragment } from "react";
/** A keyboard shortcut, one cap per key. */
export function Kbd({ keys }: { keys: string[] }) {
  return (
    <span className="ul-keys">
      {keys.map((k, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="ul-sr"> then </span>}
          <kbd>{k}</kbd>
        </Fragment>
      ))}
    </span>
  );
}
