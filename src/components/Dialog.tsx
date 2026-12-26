import { useId, useRef } from "react";
import type { Children } from "./types.js";
import { Button } from "./Button.js";
export function Dialog({
  trigger,
  title,
  children,
  close = "Close",
}: Children & { trigger: string; title: string; close?: string }) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  return (
    <>
      <Button onClick={() => ref.current?.showModal()}>{trigger}</Button>
      <dialog className="ul-modal" ref={ref} aria-labelledby={id}>
        <h2 id={id}>{title}</h2>
        {children}
        <footer>
          <Button variant="secondary" onClick={() => ref.current?.close()}>
            {close}
          </Button>
        </footer>
      </dialog>
    </>
  );
}
