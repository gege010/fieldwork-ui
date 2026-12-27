/** Uptime or run history, one block per period. State is shown by height as well as colour. */
export function Tracker({
  label,
  detail,
  blocks,
}: {
  label: string;
  detail?: string;
  blocks: { label: string; state: "ok" | "warn" | "down" | "none" }[];
}) {
  const words = {
      ok: "Working",
      warn: "Degraded",
      down: "Down",
      none: "No data",
    },
    count = (s: keyof typeof words) =>
      blocks.filter((b) => b.state === s).length;
  return (
    <figure className="ul-tracker">
      <figcaption>
        {label}
        {detail && <span>{detail}</span>}
      </figcaption>
      <div
        role="img"
        aria-label={`${label}: ${(["ok", "warn", "down", "none"] as const)
          .filter(count)
          .map((s) => `${words[s]} ${count(s)}`)
          .join(", ")}. ${blocks
          .filter((b) => b.state === "warn" || b.state === "down")
          .map((b) => `${b.label} ${words[b.state].toLowerCase()}`)
          .join(", ")}`}
      >
        {blocks.map((b, i) => (
          <span
            key={i}
            data-state={b.state}
            title={`${b.label}: ${words[b.state]}`}
          />
        ))}
      </div>
      {blocks.length > 1 && (
        <div className="ul-row">
          <span>{blocks[0].label}</span>
          <span>{blocks.at(-1)!.label}</span>
        </div>
      )}
    </figure>
  );
}
