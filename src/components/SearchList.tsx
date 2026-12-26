import { useState } from "react";
import { Field } from "./Field.js";
export function SearchList({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  const [q, set] = useState("");
  const filtered = items.filter((s) =>
    s.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <div className="ul-stack">
      <Field
        type="search"
        label={label}
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      <div role="status">{filtered.length} results</div>
      <ul>
        {filtered.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
