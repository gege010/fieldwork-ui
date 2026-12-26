export function Progress({ label, value }: { label: string; value: number }) {
  return (
    <label className="ul-field">
      {label}
      <progress max={100} value={value} />
    </label>
  );
}
