import type { Children } from "./types.js";
export function Direction({
  dir = "auto",
  lang,
  children,
}: Children & { dir?: "ltr" | "rtl" | "auto"; lang?: string }) {
  return (
    <div className="ul-direction" dir={dir} lang={lang}>
      {children}
    </div>
  );
}
