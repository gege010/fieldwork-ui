/** A rule between groups, with an optional word in it. */
export function Separator({
  label,
  vertical = false,
}: {
  label?: string;
  vertical?: boolean;
}) {
  return label ? (
    <div className="ul-separator">
      <span>{label}</span>
    </div>
  ) : (
    <div
      className="ul-separator"
      role="separator"
      aria-orientation={vertical ? "vertical" : "horizontal"}
    />
  );
}
