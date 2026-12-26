"use client";

// src/components/Button.tsx
import { jsx } from "react/jsx-runtime";
function Button({
  variant = "primary",
  busy,
  disabled,
  children,
  className = "",
  ...props
}) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      ...props,
      className: `ul-button ${className}`,
      "data-variant": variant,
      "aria-busy": busy,
      disabled: disabled || busy,
      children: busy ? "Working\u2026" : children
    }
  );
}

// src/components/Field.tsx
import { useId } from "react";
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
function Field({
  label,
  hint,
  error,
  ...props
}) {
  const id = useId();
  return /* @__PURE__ */ jsxs("label", { className: "ul-field", children: [
    label,
    /* @__PURE__ */ jsx2(
      "input",
      {
        ...props,
        "aria-invalid": error ? true : props["aria-invalid"] ?? false,
        "aria-describedby": [props["aria-describedby"], (error || hint) && id].filter(Boolean).join(" ") || void 0
      }
    ),
    (error || hint) && /* @__PURE__ */ jsx2("small", { id, role: error ? "alert" : void 0, children: error || hint })
  ] });
}

// src/components/Textarea.tsx
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
function Textarea({
  label,
  ...p
}) {
  return /* @__PURE__ */ jsxs2("label", { className: "ul-field", children: [
    label,
    /* @__PURE__ */ jsx3("textarea", { ...p })
  ] });
}

// src/components/Select.tsx
import { jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
function Select({
  label,
  options,
  ...p
}) {
  return /* @__PURE__ */ jsxs3("label", { className: "ul-field", children: [
    label,
    /* @__PURE__ */ jsx4("select", { ...p, children: options.map((o) => /* @__PURE__ */ jsx4("option", { children: o }, o)) })
  ] });
}

// src/components/Checkbox.tsx
import { jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
function Checkbox({ label, ...p }) {
  return /* @__PURE__ */ jsxs4("label", { className: "ul-check", children: [
    /* @__PURE__ */ jsx5("input", { ...p, type: "checkbox" }),
    label
  ] });
}

// src/components/Switch.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
function Switch(p) {
  return /* @__PURE__ */ jsx6(Checkbox, { ...p, role: "switch" });
}

// src/components/RadioGroup.tsx
import { useId as useId2 } from "react";
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
function RadioGroup({
  label,
  options,
  name
}) {
  const id = useId2();
  return /* @__PURE__ */ jsxs5("fieldset", { className: "ul-radio", children: [
    /* @__PURE__ */ jsx7("legend", { children: label }),
    options.map((o) => /* @__PURE__ */ jsxs5("label", { children: [
      /* @__PURE__ */ jsx7("input", { type: "radio", name: name || id, value: o }),
      o
    ] }, o))
  ] });
}

// src/components/Badge.tsx
import { jsx as jsx8 } from "react/jsx-runtime";
function Badge({
  children,
  tone = "neutral"
}) {
  return /* @__PURE__ */ jsx8("span", { className: "ul-badge", "data-tone": tone, children });
}

// src/components/Alert.tsx
import { jsx as jsx9, jsxs as jsxs6 } from "react/jsx-runtime";
function Alert({
  title,
  children,
  tone = "neutral"
}) {
  return /* @__PURE__ */ jsxs6(
    "div",
    {
      className: "ul-alert",
      "data-tone": tone,
      role: tone === "negative" ? "alert" : "status",
      children: [
        /* @__PURE__ */ jsx9("strong", { children: title }),
        /* @__PURE__ */ jsx9("div", { children })
      ]
    }
  );
}

// src/components/EmptyState.tsx
import { jsx as jsx10, jsxs as jsxs7 } from "react/jsx-runtime";
function EmptyState({ title, children }) {
  return /* @__PURE__ */ jsxs7("div", { className: "ul-empty", children: [
    /* @__PURE__ */ jsx10("strong", { children: title }),
    /* @__PURE__ */ jsx10("div", { children })
  ] });
}

// src/components/Skeleton.tsx
import { jsx as jsx11, jsxs as jsxs8 } from "react/jsx-runtime";
function Skeleton({
  lines = 3,
  label = "Loading"
}) {
  return /* @__PURE__ */ jsxs8("div", { className: "ul-skeleton", role: "status", "aria-live": "polite", children: [
    /* @__PURE__ */ jsx11("span", { className: "ul-sr", children: label }),
    Array.from({ length: Math.max(1, lines) }, (_, i) => /* @__PURE__ */ jsx11("span", { "aria-hidden": "true" }, i))
  ] });
}

// src/components/Toast.tsx
import { useState } from "react";
import { jsx as jsx12, jsxs as jsxs9 } from "react/jsx-runtime";
function Toast({
  title,
  children,
  tone = "neutral",
  dismiss = "Dismiss",
  onDismiss
}) {
  const [open, set] = useState(true);
  return /* @__PURE__ */ jsxs9(
    "div",
    {
      className: "ul-toast",
      "data-tone": tone,
      role: "status",
      "aria-live": "polite",
      hidden: !open,
      children: [
        /* @__PURE__ */ jsxs9("div", { children: [
          /* @__PURE__ */ jsx12("strong", { children: title }),
          /* @__PURE__ */ jsx12("div", { children })
        ] }),
        /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            className: "ul-button",
            "data-variant": "quiet",
            onClick: () => {
              set(false);
              onDismiss?.();
            },
            children: dismiss
          }
        )
      ]
    }
  );
}

// src/components/Avatar.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
function Avatar({ name }) {
  return /* @__PURE__ */ jsx13("span", { className: "ul-avatar", role: "img", "aria-label": name, children: name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]).join("").toUpperCase() });
}

// src/components/Progress.tsx
import { jsx as jsx14, jsxs as jsxs10 } from "react/jsx-runtime";
function Progress({ label, value }) {
  return /* @__PURE__ */ jsxs10("label", { className: "ul-field", children: [
    label,
    /* @__PURE__ */ jsx14("progress", { max: 100, value })
  ] });
}

// src/components/Accordion.tsx
import { jsx as jsx15, jsxs as jsxs11 } from "react/jsx-runtime";
function Accordion({ title, children }) {
  return /* @__PURE__ */ jsxs11("details", { className: "ul-fold", children: [
    /* @__PURE__ */ jsx15("summary", { children: title }),
    children
  ] });
}

// src/components/Menu.tsx
import { jsx as jsx16, jsxs as jsxs12 } from "react/jsx-runtime";
function Menu({
  label,
  items
}) {
  return /* @__PURE__ */ jsxs12("details", { className: "ul-menu", children: [
    /* @__PURE__ */ jsx16("summary", { children: label }),
    /* @__PURE__ */ jsx16("ul", { children: items.map(({ title, href }) => /* @__PURE__ */ jsx16("li", { children: /* @__PURE__ */ jsx16("a", { href, children: title }) }, href)) })
  ] });
}

// src/components/Pagination.tsx
import { jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";
function Pagination({
  page,
  total,
  href,
  label = "Pages",
  previous = "Previous",
  next = "Next"
}) {
  const current = Math.min(Math.max(1, page), Math.max(1, total));
  const shown = [.../* @__PURE__ */ new Set([1, current - 1, current, current + 1, total])].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  return /* @__PURE__ */ jsx17("nav", { className: "ul-pages", "aria-label": label, children: /* @__PURE__ */ jsxs13("ul", { children: [
    /* @__PURE__ */ jsx17("li", { children: current > 1 ? /* @__PURE__ */ jsx17("a", { href: href(current - 1), children: previous }) : /* @__PURE__ */ jsx17("span", { "aria-disabled": "true", children: previous }) }),
    shown.map((p, i) => /* @__PURE__ */ jsxs13("li", { children: [
      i > 0 && p - shown[i - 1] > 1 && /* @__PURE__ */ jsx17("span", { "aria-hidden": "true", children: "\u2026" }),
      /* @__PURE__ */ jsx17("a", { href: href(p), "aria-current": p === current ? "page" : void 0, children: p })
    ] }, p)),
    /* @__PURE__ */ jsx17("li", { children: current < total ? /* @__PURE__ */ jsx17("a", { href: href(current + 1), children: next }) : /* @__PURE__ */ jsx17("span", { "aria-disabled": "true", children: next }) })
  ] }) });
}

// src/components/Steps.tsx
import { jsx as jsx18, jsxs as jsxs14 } from "react/jsx-runtime";
function Steps({
  label,
  steps,
  current,
  done = "Completed"
}) {
  return /* @__PURE__ */ jsx18("ol", { className: "ul-steps", "aria-label": label, children: steps.map((step, i) => /* @__PURE__ */ jsxs14(
    "li",
    {
      "data-state": i < current ? "done" : i === current ? "current" : "upcoming",
      "aria-current": i === current ? "step" : void 0,
      children: [
        i < current && /* @__PURE__ */ jsxs14("span", { className: "ul-sr", children: [
          done,
          ": "
        ] }),
        step
      ]
    },
    i
  )) });
}

// src/components/Dialog.tsx
import { useId as useId3, useRef } from "react";
import { Fragment, jsx as jsx19, jsxs as jsxs15 } from "react/jsx-runtime";
function Dialog({
  trigger,
  title,
  children,
  close = "Close"
}) {
  const ref = useRef(null), id = useId3();
  return /* @__PURE__ */ jsxs15(Fragment, { children: [
    /* @__PURE__ */ jsx19(Button, { onClick: () => ref.current?.showModal(), children: trigger }),
    /* @__PURE__ */ jsxs15("dialog", { className: "ul-modal", ref, "aria-labelledby": id, children: [
      /* @__PURE__ */ jsx19("h2", { id, children: title }),
      children,
      /* @__PURE__ */ jsx19("footer", { children: /* @__PURE__ */ jsx19(Button, { variant: "secondary", onClick: () => ref.current?.close(), children: close }) })
    ] })
  ] });
}

// src/components/Tabs.tsx
import { useId as useId4, useState as useState2 } from "react";
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";
function Tabs({
  label,
  items
}) {
  const [active, set] = useState2(0), id = useId4();
  const selected = Math.min(active, items.length - 1);
  return /* @__PURE__ */ jsxs16("div", { children: [
    /* @__PURE__ */ jsx20("div", { className: "ul-tabs", role: "tablist", "aria-label": label, children: items.map(({ title }, i) => /* @__PURE__ */ jsx20(
      "button",
      {
        type: "button",
        id: id + i,
        "aria-controls": id + "p" + i,
        role: "tab",
        tabIndex: selected === i ? 0 : -1,
        "aria-selected": selected === i,
        onClick: () => set(i),
        onKeyDown: (e) => {
          const n = items.length;
          const j = {
            ArrowRight: (i + 1) % n,
            ArrowLeft: (i + n - 1) % n,
            Home: 0,
            End: n - 1
          }[e.key];
          if (typeof j === "number") {
            e.preventDefault();
            set(j);
            document.getElementById(id + j)?.focus();
          }
        },
        children: title
      },
      i
    )) }),
    items.map(({ body }, i) => /* @__PURE__ */ jsx20(
      "div",
      {
        role: "tabpanel",
        className: "ul-panel",
        tabIndex: 0,
        hidden: i !== selected,
        id: id + "p" + i,
        "aria-labelledby": id + i,
        children: body
      },
      i
    ))
  ] });
}

// src/components/Breadcrumbs.tsx
import { jsx as jsx21 } from "react/jsx-runtime";
function Breadcrumbs({
  items,
  label = "Breadcrumb"
}) {
  return /* @__PURE__ */ jsx21("nav", { className: "ul-crumb", "aria-label": label, children: items.map(({ title, href }, i) => /* @__PURE__ */ jsx21(
    "a",
    {
      "aria-current": i === items.length - 1 ? "page" : void 0,
      href,
      children: title
    },
    href
  )) });
}

// src/components/Metric.tsx
import { jsx as jsx22, jsxs as jsxs17 } from "react/jsx-runtime";
function Metric({
  label,
  value,
  detail
}) {
  return /* @__PURE__ */ jsxs17("div", { className: "ul-metric", children: [
    /* @__PURE__ */ jsx22("span", { children: label }),
    /* @__PURE__ */ jsx22("strong", { children: value }),
    detail
  ] });
}

// src/components/TrendChart.tsx
import { jsx as jsx23, jsxs as jsxs18 } from "react/jsx-runtime";
function TrendChart({ label, data }) {
  if (!data.length || !data.every(Number.isFinite))
    return /* @__PURE__ */ jsx23("p", { className: "ul-muted", children: "No data" });
  const low = data.reduce((a, b) => Math.min(a, b)), high = data.reduce((a, b) => Math.max(a, b));
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1;
  const points = data.map((v, i) => [
    data.length === 1 ? 240 : 8 + 464 * i / (data.length - 1),
    low === high ? 75 : 135 - 120 * (v / scale - low / scale) / (high / scale - low / scale)
  ]);
  const last = points[points.length - 1];
  return /* @__PURE__ */ jsxs18("figure", { className: "ul-chart", children: [
    /* @__PURE__ */ jsx23("figcaption", { children: label }),
    /* @__PURE__ */ jsxs18(
      "svg",
      {
        role: "img",
        "aria-label": label + ": " + data.join(", "),
        viewBox: "0 0 480 150",
        children: [
          [15, 55, 95, 135].map((y) => /* @__PURE__ */ jsx23(
            "path",
            {
              d: `M8 ${y}h464`,
              stroke: "var(--ul-line)",
              strokeDasharray: "2 5",
              strokeLinecap: "round"
            },
            y
          )),
          points.length > 1 && /* @__PURE__ */ jsx23(
            "path",
            {
              className: "ul-chart-area",
              d: `M${points[0][0]} 135L${points.map((p) => p.join(" ")).join("L")}L${last[0]} 135Z`
            }
          ),
          /* @__PURE__ */ jsx23(
            "polyline",
            {
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2.5",
              strokeLinejoin: "round",
              strokeLinecap: "round",
              points: points.map((p) => p.join(",")).join(" ")
            }
          ),
          /* @__PURE__ */ jsx23("circle", { className: "ul-chart-halo", cx: last[0], cy: last[1], r: "10" }),
          /* @__PURE__ */ jsx23(
            "circle",
            {
              cx: last[0],
              cy: last[1],
              r: "4.5",
              fill: "currentColor",
              stroke: "var(--ul-bg)",
              strokeWidth: "2"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxs18("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsxs18("span", { children: [
        "Min ",
        low
      ] }),
      /* @__PURE__ */ jsxs18("span", { children: [
        "Max ",
        high
      ] })
    ] })
  ] });
}

// src/components/BarList.tsx
import { jsx as jsx24 } from "react/jsx-runtime";
function BarList({ items }) {
  if (!items.length || items.some((i) => !Number.isFinite(i.value) || i.value < 0))
    return /* @__PURE__ */ jsx24("p", { className: "ul-muted", children: "No data" });
  const max = items.reduce((m, i) => Math.max(m, i.value), 0) || 1;
  return /* @__PURE__ */ jsx24("div", { className: "ul-bars", children: items.map(({ label, value }, i) => /* @__PURE__ */ jsx24(
    Progress,
    {
      label: `${label} \xB7 ${value}`,
      value: 100 * (value / max)
    },
    i
  )) });
}

// src/components/DataTable.tsx
import { useState as useState3 } from "react";
import { jsx as jsx25, jsxs as jsxs19 } from "react/jsx-runtime";
function DataTable({
  caption,
  columns,
  rows
}) {
  const [sort, set] = useState3({ i: -1, dir: 1 });
  const numeric = sort.i >= 0 && rows.every((row) => {
    const value = row[sort.i];
    return String(value).trim() !== "" && Number.isFinite(Number(value));
  });
  const ordered = sort.i < 0 ? rows : [...rows].sort((a, b) => {
    const x = a[sort.i], y = b[sort.i];
    return sort.dir * (numeric ? Number(x) - Number(y) : String(x).localeCompare(String(y), void 0, {
      numeric: true
    }));
  });
  return /* @__PURE__ */ jsx25("div", { className: "ul-table", role: "region", "aria-label": caption, tabIndex: 0, children: /* @__PURE__ */ jsxs19("table", { children: [
    /* @__PURE__ */ jsx25("caption", { children: caption }),
    /* @__PURE__ */ jsx25("thead", { children: /* @__PURE__ */ jsx25("tr", { children: columns.map((c, i) => /* @__PURE__ */ jsx25(
      "th",
      {
        scope: "col",
        "aria-sort": sort.i === i ? sort.dir === 1 ? "ascending" : "descending" : "none",
        children: /* @__PURE__ */ jsxs19(
          "button",
          {
            type: "button",
            onClick: () => set({ i, dir: sort.i === i ? -sort.dir : 1 }),
            children: [
              c,
              " ",
              /* @__PURE__ */ jsx25("span", { "aria-hidden": "true", children: sort.i === i ? sort.dir === 1 ? "\u2191" : "\u2193" : "\u2195" })
            ]
          }
        )
      },
      i
    )) }) }),
    /* @__PURE__ */ jsx25("tbody", { children: ordered.length ? ordered.map((row, i) => /* @__PURE__ */ jsx25("tr", { children: row.map((v, j) => /* @__PURE__ */ jsx25("td", { children: v }, j)) }, i)) : /* @__PURE__ */ jsx25("tr", { children: /* @__PURE__ */ jsx25("td", { colSpan: columns.length, children: "No results" }) }) })
  ] }) });
}

// src/components/Analytics.tsx
import { jsx as jsx26, jsxs as jsxs20 } from "react/jsx-runtime";
function Analytics({ label, data }) {
  return /* @__PURE__ */ jsxs20("section", { className: "ul-stack", children: [
    /* @__PURE__ */ jsx26(
      Metric,
      {
        label,
        value: data.at(-1)?.value ?? "\u2014",
        detail: data.at(-1)?.label
      }
    ),
    /* @__PURE__ */ jsx26(TrendChart, { label, data: data.map((d) => d.value) }),
    /* @__PURE__ */ jsx26(
      DataTable,
      {
        caption: "Series",
        columns: ["Period", label],
        rows: data.map((d) => [d.label, d.value])
      }
    )
  ] });
}

// src/components/Header.tsx
import { jsx as jsx27, jsxs as jsxs21 } from "react/jsx-runtime";
function Header({ brand, children }) {
  return /* @__PURE__ */ jsxs21("header", { className: "ul-row ul-line", children: [
    /* @__PURE__ */ jsx27("strong", { children: brand }),
    /* @__PURE__ */ jsx27("nav", { className: "ul-links", children })
  ] });
}

// src/components/Hero.tsx
import { jsx as jsx28, jsxs as jsxs22 } from "react/jsx-runtime";
function Hero({
  title,
  description,
  children
}) {
  return /* @__PURE__ */ jsxs22("section", { className: "ul-hero", children: [
    /* @__PURE__ */ jsx28("h1", { children: title }),
    /* @__PURE__ */ jsx28("p", { children: description }),
    children
  ] });
}

// src/components/FeatureList.tsx
import { jsx as jsx29, jsxs as jsxs23 } from "react/jsx-runtime";
function FeatureList({
  items
}) {
  return /* @__PURE__ */ jsx29("dl", { className: "ul-features", children: items.map((item) => /* @__PURE__ */ jsxs23("div", { children: [
    /* @__PURE__ */ jsx29("dt", { children: item.title }),
    /* @__PURE__ */ jsx29("dd", { children: item.description })
  ] }, item.title)) });
}

// src/components/Pricing.tsx
import { jsx as jsx30, jsxs as jsxs24 } from "react/jsx-runtime";
function Pricing({
  title,
  price,
  features,
  children
}) {
  return /* @__PURE__ */ jsxs24("section", { className: "ul-plan", children: [
    /* @__PURE__ */ jsx30(Metric, { label: title, value: price }),
    /* @__PURE__ */ jsx30("ul", { children: features.map((f) => /* @__PURE__ */ jsx30("li", { children: f }, f)) }),
    children
  ] });
}

// src/components/Quote.tsx
import { jsx as jsx31, jsxs as jsxs25 } from "react/jsx-runtime";
function Quote({ author, children }) {
  return /* @__PURE__ */ jsxs25("figure", { className: "ul-quote", children: [
    /* @__PURE__ */ jsx31("blockquote", { children }),
    /* @__PURE__ */ jsx31("figcaption", { children: author })
  ] });
}

// src/components/CallToAction.tsx
import { jsx as jsx32, jsxs as jsxs26 } from "react/jsx-runtime";
function CallToAction({
  title,
  children
}) {
  return /* @__PURE__ */ jsxs26("section", { className: "ul-row ul-cta", children: [
    /* @__PURE__ */ jsx32("h2", { children: title }),
    children
  ] });
}

// src/components/Footer.tsx
import { jsx as jsx33, jsxs as jsxs27 } from "react/jsx-runtime";
function Footer({ credit, children }) {
  return /* @__PURE__ */ jsxs27("footer", { className: "ul-row ul-line", children: [
    /* @__PURE__ */ jsx33("small", { children: credit }),
    /* @__PURE__ */ jsx33("div", { className: "ul-links", children })
  ] });
}

// src/components/Timeline.tsx
import { jsx as jsx34, jsxs as jsxs28 } from "react/jsx-runtime";
function Timeline({
  events
}) {
  return /* @__PURE__ */ jsx34("ol", { className: "ul-timeline", children: events.map(({ date, title }, i) => /* @__PURE__ */ jsxs28("li", { children: [
    /* @__PURE__ */ jsx34("small", { children: date }),
    title
  ] }, i)) });
}

// src/components/DescriptionList.tsx
import { jsx as jsx35, jsxs as jsxs29 } from "react/jsx-runtime";
function DescriptionList({
  items
}) {
  return /* @__PURE__ */ jsx35("dl", { className: "ul-dl", children: items.map(({ term, detail }) => /* @__PURE__ */ jsxs29("div", { children: [
    /* @__PURE__ */ jsx35("dt", { children: term }),
    /* @__PURE__ */ jsx35("dd", { children: detail })
  ] }, term)) });
}

// src/components/SearchList.tsx
import { useState as useState4 } from "react";
import { jsx as jsx36, jsxs as jsxs30 } from "react/jsx-runtime";
function SearchList({
  label,
  items
}) {
  const [q, set] = useState4("");
  const filtered = items.filter(
    (s) => s.toLowerCase().includes(q.trim().toLowerCase())
  );
  return /* @__PURE__ */ jsxs30("div", { className: "ul-stack", children: [
    /* @__PURE__ */ jsx36(
      Field,
      {
        type: "search",
        label,
        value: q,
        onChange: (e) => set(e.target.value)
      }
    ),
    /* @__PURE__ */ jsxs30("div", { role: "status", children: [
      filtered.length,
      " results"
    ] }),
    /* @__PURE__ */ jsx36("ul", { children: filtered.map((s, i) => /* @__PURE__ */ jsx36("li", { children: s }, i)) })
  ] });
}

// src/components/SegmentedControl.tsx
import { useId as useId5 } from "react";
import { jsx as jsx37, jsxs as jsxs31 } from "react/jsx-runtime";
function SegmentedControl({
  label,
  options,
  name,
  defaultValue,
  onChange
}) {
  const id = useId5();
  return /* @__PURE__ */ jsxs31("fieldset", { className: "ul-segmented", children: [
    /* @__PURE__ */ jsx37("legend", { children: label }),
    /* @__PURE__ */ jsx37("div", { children: options.map((o) => /* @__PURE__ */ jsxs31("label", { children: [
      /* @__PURE__ */ jsx37(
        "input",
        {
          type: "radio",
          name: name || id,
          value: o,
          defaultChecked: o === (defaultValue ?? options[0]),
          onChange: () => onChange?.(o)
        }
      ),
      o
    ] }, o)) })
  ] });
}

// src/components/Slider.tsx
import { useId as useId6, useState as useState5 } from "react";
import { jsx as jsx38, jsxs as jsxs32 } from "react/jsx-runtime";
function Slider({
  label,
  unit = "",
  min = 0,
  max = 100,
  defaultValue,
  onChange,
  ...props
}) {
  const id = useId6();
  const [value, set] = useState5(defaultValue ?? min);
  return /* @__PURE__ */ jsxs32("div", { className: "ul-slider", "data-ul-slider": true, children: [
    /* @__PURE__ */ jsx38("label", { htmlFor: id, children: label }),
    /* @__PURE__ */ jsxs32("output", { htmlFor: id, "data-unit": unit, children: [
      value,
      unit
    ] }),
    /* @__PURE__ */ jsx38(
      "input",
      {
        ...props,
        id,
        type: "range",
        min,
        max,
        value,
        onChange: (e) => {
          set(Number(e.target.value));
          onChange?.(Number(e.target.value));
        }
      }
    )
  ] });
}
export {
  Accordion,
  Alert,
  Analytics,
  Avatar,
  Badge,
  BarList,
  Breadcrumbs,
  Button,
  CallToAction,
  Checkbox,
  DataTable,
  DescriptionList,
  Dialog,
  EmptyState,
  FeatureList,
  Field,
  Footer,
  Header,
  Hero,
  Menu,
  Metric,
  Pagination,
  Pricing,
  Progress,
  Quote,
  RadioGroup,
  SearchList,
  SegmentedControl,
  Select,
  Skeleton,
  Slider,
  Steps,
  Switch,
  Tabs,
  Textarea,
  Timeline,
  Toast,
  TrendChart
};
