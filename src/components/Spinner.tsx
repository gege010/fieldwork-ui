/** Waiting with no known length. Say what is happening; use Progress when you know how far along it is. */
export function Spinner({
  label,
  hideLabel = false,
}: {
  label: string;
  hideLabel?: boolean;
}) {
  return (
    <span className="ul-spinner" role="status">
      <i aria-hidden="true" />
      <span className={hideLabel ? "ul-sr" : undefined}>{label}</span>
    </span>
  );
}
