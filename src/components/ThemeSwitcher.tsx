import { useEffect, useId, useRef, useState } from "react";
/** Light, dark or system. Sets data-theme on the closest .ul-kit and can remember the choice. */
export function ThemeSwitcher({
  label = "Theme",
  options = ["Light", "Dark", "System"],
  defaultValue = "system",
  storageKey,
  onChange,
}: {
  label?: string;
  /** Visible words for light, dark and system, in that order. */
  options?: [string, string, string];
  defaultValue?: "light" | "dark" | "system";
  /** localStorage key. Leave out to forget the choice on reload. */
  storageKey?: string;
  onChange?: (mode: "light" | "dark" | "system") => void;
}) {
  const id = useId(),
    ref = useRef<HTMLFieldSetElement>(null),
    [mode, set] = useState(defaultValue);
  useEffect(() => {
    try {
      const saved = storageKey && localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark" || saved === "system")
        set(saved);
    } catch {
      // Storage can be blocked; the switcher still works for this visit.
    }
  }, [storageKey]);
  useEffect(() => {
    const query = matchMedia("(prefers-color-scheme: dark)"),
      paint = () => {
        const kit = ref.current?.closest<HTMLElement>(".ul-kit");
        if (kit)
          kit.dataset.theme =
            mode === "system" ? (query.matches ? "dark" : "light") : mode;
      };
    paint();
    query.addEventListener("change", paint);
    return () => query.removeEventListener("change", paint);
  }, [mode]);
  return (
    <fieldset className="ul-segmented" data-ul-themes="" ref={ref}>
      <legend>{label}</legend>
      <div>
        {(["light", "dark", "system"] as const).map((m, i) => (
          <label key={m}>
            <input
              type="radio"
              name={id}
              value={m}
              checked={m === mode}
              onChange={() => {
                set(m);
                try {
                  if (storageKey) localStorage.setItem(storageKey, m);
                } catch {
                  // Same as above: remembering is optional.
                }
                onChange?.(m);
              }}
            />
            {options[i]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
