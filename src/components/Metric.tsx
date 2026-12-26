import { type ReactNode as Node } from "react";
export function Metric({
  label,
  value,
  detail,
}: {
  label: string;
  value: Node;
  detail?: Node;
}) {
  return (
    <div className="ul-metric">
      <span>{label}</span>
      <strong>{value}</strong>
      {detail}
    </div>
  );
}
