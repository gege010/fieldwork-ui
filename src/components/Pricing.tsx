import type { Children } from "./types.js";
import { Metric } from "./Metric.js";
export function Pricing({
  title,
  price,
  features,
  children,
}: Children & { title: string; price: string; features: string[] }) {
  return (
    <section className="ul-plan">
      <Metric label={title} value={price} />
      <ul>
        {features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      {children}
    </section>
  );
}
