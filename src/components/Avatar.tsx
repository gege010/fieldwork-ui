export function Avatar({ name }: { name: string }) {
  return (
    <span className="ul-avatar" role="img" aria-label={name}>
      {name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((s) => s[0])
        .join("")
        .toUpperCase()}
    </span>
  );
}
