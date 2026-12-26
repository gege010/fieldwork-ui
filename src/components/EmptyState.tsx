import type { Children } from "./types.js";
export function EmptyState({ title, children }: Children & { title: string }) {
  return (
    <div className="ul-empty">
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}
