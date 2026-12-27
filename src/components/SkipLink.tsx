export function SkipLink({
  target,
  children,
}: {
  target: string;
  children: string;
}) {
  return (
    <a className="ul-skip" href={`#${target}`}>
      {children}
    </a>
  );
}
