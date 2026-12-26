"use client";
import {
  useId,
  useState,
  useRef,
  type ReactNode as Node,
  type ComponentPropsWithoutRef as Props,
} from "react";
type Children = { children: Node };
type Tone = "neutral" | "positive" | "negative";
export function Button({
  variant = "primary",
  busy,
  disabled,
  children,
  className = "",
  ...props
}: Props<"button"> & {
  variant?: "primary" | "secondary" | "danger" | "quiet";
  busy?: boolean;
}) {
  return (
    <button
      type="button"
      {...props}
      className={`ul-button ${className}`}
      data-variant={variant}
      aria-busy={busy}
      disabled={disabled || busy}
    >
      {busy ? "Working…" : children}
    </button>
  );
}
export function Field({
  label,
  hint,
  error,
  ...props
}: Props<"input"> & { label: string; hint?: string; error?: string }) {
  const id = useId();
  return (
    <label className="ul-field">
      {label}
      <input
        {...props}
        aria-invalid={error ? true : (props["aria-invalid"] ?? false)}
        aria-describedby={
          [props["aria-describedby"], (error || hint) && id]
            .filter(Boolean)
            .join(" ") || undefined
        }
      />
      {(error || hint) && (
        <small id={id} role={error ? "alert" : undefined}>
          {error || hint}
        </small>
      )}
    </label>
  );
}
export function Textarea({
  label,
  ...p
}: Props<"textarea"> & { label: string }) {
  return (
    <label className="ul-field">
      {label}
      <textarea {...p} />
    </label>
  );
}
export function Select({
  label,
  options,
  ...p
}: Props<"select"> & { label: string; options: string[] }) {
  return (
    <label className="ul-field">
      {label}
      <select {...p}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
export function Checkbox({ label, ...p }: Props<"input"> & { label: string }) {
  return (
    <label className="ul-check">
      <input {...p} type="checkbox" />
      {label}
    </label>
  );
}
export function Switch(p: Props<"input"> & { label: string }) {
  return <Checkbox {...p} role="switch" />;
}
export function RadioGroup({
  label,
  options,
  name,
}: {
  label: string;
  options: string[];
  name?: string;
}) {
  const id = useId();
  return (
    <fieldset className="ul-radio">
      <legend>{label}</legend>
      {options.map((o) => (
        <label key={o}>
          <input type="radio" name={name || id} value={o} />
          {o}
        </label>
      ))}
    </fieldset>
  );
}
export function Badge({
  children,
  tone = "neutral",
}: Children & { tone?: Tone }) {
  return (
    <span className="ul-badge" data-tone={tone}>
      {children}
    </span>
  );
}
export function Alert({
  title,
  children,
  tone = "neutral",
}: Children & { title: string; tone?: Tone }) {
  return (
    <div
      className="ul-alert"
      data-tone={tone}
      role={tone === "negative" ? "alert" : "status"}
    >
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}
export function EmptyState({ title, children }: Children & { title: string }) {
  return (
    <div className="ul-empty">
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}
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
export function Progress({ label, value }: { label: string; value: number }) {
  return (
    <label className="ul-field">
      {label}
      <progress max={100} value={value} />
    </label>
  );
}
export function Accordion({ title, children }: Children & { title: string }) {
  return (
    <details className="ul-fold">
      <summary>{title}</summary>
      {children}
    </details>
  );
}
export function Dialog({
  trigger,
  title,
  children,
  close = "Close",
}: Children & { trigger: string; title: string; close?: string }) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  return (
    <>
      <Button onClick={() => ref.current?.showModal()}>{trigger}</Button>
      <dialog className="ul-modal" ref={ref} aria-labelledby={id}>
        <h2 id={id}>{title}</h2>
        {children}
        <footer>
          <Button variant="secondary" onClick={() => ref.current?.close()}>
            {close}
          </Button>
        </footer>
      </dialog>
    </>
  );
}
export function Tabs({
  label,
  items,
}: {
  label: string;
  items: { title: string; body: Node }[];
}) {
  const [active, set] = useState(0),
    id = useId();
  const selected = Math.min(active, items.length - 1);
  return (
    <div>
      <div className="ul-tabs" role="tablist" aria-label={label}>
        {items.map(({ title }, i) => (
          <button
            type="button"
            key={i}
            id={id + i}
            aria-controls={id + "p" + i}
            role="tab"
            tabIndex={selected === i ? 0 : -1}
            aria-selected={selected === i}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              const n = items.length;
              const j = (
                {
                  ArrowRight: (i + 1) % n,
                  ArrowLeft: (i + n - 1) % n,
                  Home: 0,
                  End: n - 1,
                } as Record<string, number>
              )[e.key];
              if (typeof j === "number") {
                e.preventDefault();
                set(j);
                document.getElementById(id + j)?.focus();
              }
            }}
          >
            {title}
          </button>
        ))}
      </div>
      {items.map(({ body }, i) => (
        <div
          key={i}
          role="tabpanel"
          className="ul-panel"
          tabIndex={0}
          hidden={i !== selected}
          id={id + "p" + i}
          aria-labelledby={id + i}
        >
          {body}
        </div>
      ))}
    </div>
  );
}
export function Breadcrumbs({
  items,
  label = "Breadcrumb",
}: {
  items: { title: string; href: string }[];
  label?: string;
}) {
  return (
    <nav className="ul-crumb" aria-label={label}>
      {items.map(({ title, href }, i) => (
        <a
          key={href}
          aria-current={i === items.length - 1 ? "page" : undefined}
          href={href}
        >
          {title}
        </a>
      ))}
    </nav>
  );
}
type Datum = { label: string; value: number };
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
export function TrendChart({ label, data }: { label: string; data: number[] }) {
  if (!data.length || !data.every(Number.isFinite))
    return <p className="ul-muted">No data</p>;
  const low = data.reduce((a, b) => Math.min(a, b)),
    high = data.reduce((a, b) => Math.max(a, b));
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1;
  const points = data.map((v, i) => [
    data.length === 1 ? 240 : 8 + (464 * i) / (data.length - 1),
    low === high
      ? 75
      : 135 - (120 * (v / scale - low / scale)) / (high / scale - low / scale),
  ]);
  const last = points[points.length - 1];
  return (
    <figure className="ul-chart">
      <figcaption>{label}</figcaption>
      <svg
        role="img"
        aria-label={label + ": " + data.join(", ")}
        viewBox="0 0 480 150"
      >
        {[15, 55, 95, 135].map((y) => (
          <path
            key={y}
            d={`M8 ${y}h464`}
            stroke="var(--ul-line)"
            strokeDasharray="3 4"
          />
        ))}
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
          points={points.map((p) => p.join(",")).join(" ")}
        />
        <circle cx={last[0]} cy={last[1]} r="5" fill="currentColor" />
      </svg>
      <div className="ul-row">
        <span>Min {low}</span>
        <span>Max {high}</span>
      </div>
    </figure>
  );
}
export function BarList({ items }: { items: Datum[] }) {
  if (
    !items.length ||
    items.some((i) => !Number.isFinite(i.value) || i.value < 0)
  )
    return <p className="ul-muted">No data</p>;
  const max = items.reduce((m, i) => Math.max(m, i.value), 0) || 1;
  return (
    <div className="ul-bars">
      {items.map(({ label, value }, i) => (
        <Progress
          key={i}
          label={`${label} · ${value}`}
          value={100 * (value / max)}
        />
      ))}
    </div>
  );
}
export function DataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: (string | number)[][];
}) {
  const [sort, set] = useState({ i: -1, dir: 1 });
  const numeric =
    sort.i >= 0 &&
    rows.every((row) => {
      const value = row[sort.i];
      return String(value).trim() !== "" && Number.isFinite(Number(value));
    });
  const ordered =
    sort.i < 0
      ? rows
      : [...rows].sort((a, b) => {
          const x = a[sort.i],
            y = b[sort.i];
          return (
            sort.dir *
            (numeric
              ? Number(x) - Number(y)
              : String(x).localeCompare(String(y), undefined, {
                  numeric: true,
                }))
          );
        });
  return (
    <div className="ul-table" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={i}
                scope="col"
                aria-sort={
                  sort.i === i
                    ? sort.dir === 1
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                <button
                  type="button"
                  onClick={() => set({ i, dir: sort.i === i ? -sort.dir : 1 })}
                >
                  {c} {sort.i === i ? (sort.dir === 1 ? "↑" : "↓") : "↕"}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordered.length ? (
            ordered.map((row, i) => (
              <tr key={i}>
                {row.map((v, j) => (
                  <td key={j}>{v}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length}>No results</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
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
export function Header({ brand, children }: Children & { brand: string }) {
  return (
    <header className="ul-row ul-line">
      <strong>{brand}</strong>
      <nav className="ul-links">{children}</nav>
    </header>
  );
}
export function Hero({
  title,
  description,
  children,
}: { title: string; description: string } & Children) {
  return (
    <section className="ul-hero">
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </section>
  );
}
export function FeatureList({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <dl className="ul-features">
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}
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
export function Quote({ author, children }: Children & { author: string }) {
  return (
    <figure className="ul-quote">
      <blockquote>{children}</blockquote>
      <figcaption>{author}</figcaption>
    </figure>
  );
}
export function CallToAction({
  title,
  children,
}: Children & { title: string }) {
  return (
    <section className="ul-row ul-cta">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function Footer({ credit, children }: Children & { credit: string }) {
  return (
    <footer className="ul-row ul-line">
      <small>{credit}</small>
      <div className="ul-links">{children}</div>
    </footer>
  );
}
export function Timeline({
  events,
}: {
  events: { date: string; title: string }[];
}) {
  return (
    <ol className="ul-timeline">
      {events.map(({ date, title }, i) => (
        <li key={i}>
          <small>{date}</small>
          {title}
        </li>
      ))}
    </ol>
  );
}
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
