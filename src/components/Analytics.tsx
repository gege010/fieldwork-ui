import type { Datum } from "./types.js";
import { Metric } from "./Metric.js";
import { TrendChart } from "./TrendChart.js";
import { DataTable } from "./DataTable.js";
export function Analytics({ label, data }: { label: string; data: Datum[] }) {
  return (
    <section className="ul-stack">
      <Metric
        label={label}
        value={data.at(-1)?.value ?? "—"}
        detail={data.at(-1)?.label}
      />
      <TrendChart label={label} data={data.map((d) => d.value)} />
      <DataTable
        caption="Series"
        columns={["Period", label]}
        rows={data.map((d) => [d.label, d.value])}
      />
    </section>
  );
}
