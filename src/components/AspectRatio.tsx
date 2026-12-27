import type { Children } from "./types.js";
/** Holds space for an image, video or map so the page does not jump. */
export function AspectRatio({
  ratio = "16 / 9",
  children,
}: Children & { ratio?: string }) {
  return (
    <div className="ul-ratio" style={{ aspectRatio: ratio }}>
      {children}
    </div>
  );
}
