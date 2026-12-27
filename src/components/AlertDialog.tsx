import { useId, useRef } from "react";
import type { Children } from "./types.js";
import { Button } from "./Button.js";
/** Confirm something that cannot be undone. Name the action on the button, not "OK". */
export function AlertDialog({
  trigger,
  title,
  children,
  confirm,
  cancel = "Cancel",
  danger = true,
  onConfirm,
}: Children & {
  trigger: string;
  title: string;
  confirm: string;
  cancel?: string;
  danger?: boolean;
  onConfirm?: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  return (
    <>
      <Button variant="secondary" onClick={() => ref.current?.showModal()}>
        {trigger}
      </Button>
      <dialog
        className="ul-modal"
        role="alertdialog"
        ref={ref}
        aria-labelledby={id}
        aria-describedby={id + "d"}
      >
        <h2 id={id}>{title}</h2>
        <div id={id + "d"}>{children}</div>
        <footer>
          <Button
            variant="secondary"
            autoFocus
            onClick={() => ref.current?.close()}
          >
            {cancel}
          </Button>
          <Button
            variant={danger ? "danger" : "primary"}
            onClick={() => {
              ref.current?.close();
              onConfirm?.();
            }}
          >
            {confirm}
          </Button>
        </footer>
      </dialog>
    </>
  );
}
