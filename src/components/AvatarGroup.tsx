const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join("")
    .toUpperCase();
export function AvatarGroup({
  label,
  names,
  max = 4,
}: {
  label: string;
  names: string[];
  max?: number;
}) {
  const shown = names.slice(0, max),
    rest = names.length - shown.length;
  return (
    <div className="ul-avatars" role="group" aria-label={label}>
      {shown.map((name, i) => (
        <span
          className="ul-avatar"
          role="img"
          aria-label={name}
          data-hue={i % 4}
          key={i}
        >
          {initials(name)}
        </span>
      ))}
      {rest > 0 && (
        <span className="ul-avatar" role="img" aria-label={`${rest} more`} data-more="">
          +{rest}
        </span>
      )}
    </div>
  );
}
