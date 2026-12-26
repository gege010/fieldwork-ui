import { useId, useRef } from "react";
import type { Children } from "./types.js";
import { Button } from "./Button.js";
export function Drawer({
  trigger,
  title,
  children,
  close = "Done",
  side = "end",
}: Children & {
  trigger: string;
  title: string;
  close?: string;
  side?: "start" | "end";
}) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  return (
    <>
      <Button variant="secondary" onClick={() => ref.current?.showModal()}>
        {trigger}
      </Button>
      <dialog
        className="ul-modal ul-drawer"
        data-side={side}
        ref={ref}
        aria-labelledby={id}
      >
        <h2 id={id}>{title}</h2>
        {children}
        <footer>
          <Button onClick={() => ref.current?.close()}>{close}</Button>
        </footer>
      </dialog>
    </>
  );
}
