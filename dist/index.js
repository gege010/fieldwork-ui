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

// src/components/Avatar.tsx
import { jsx as jsx11 } from "react/jsx-runtime";
function Avatar({ name }) {
  return /* @__PURE__ */ jsx11("span", { className: "ul-avatar", role: "img", "aria-label": name, children: name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]).join("").toUpperCase() });
}

// src/components/Progress.tsx
import { jsx as jsx12, jsxs as jsxs8 } from "react/jsx-runtime";
function Progress({ label, value }) {
  return /* @__PURE__ */ jsxs8("label", { className: "ul-field", children: [
    label,
    /* @__PURE__ */ jsx12("progress", { max: 100, value })
  ] });
}

// src/components/Accordion.tsx
import { jsx as jsx13, jsxs as jsxs9 } from "react/jsx-runtime";
function Accordion({ title, children }) {
  return /* @__PURE__ */ jsxs9("details", { className: "ul-fold", children: [
    /* @__PURE__ */ jsx13("summary", { children: title }),
    children
  ] });
}

// src/components/Dialog.tsx
import { useId as useId3, useRef } from "react";
import { Fragment, jsx as jsx14, jsxs as jsxs10 } from "react/jsx-runtime";
function Dialog({
  trigger,
  title,
  children,
  close = "Close"
}) {
  const ref = useRef(null), id = useId3();
  return /* @__PURE__ */ jsxs10(Fragment, { children: [
    /* @__PURE__ */ jsx14(Button, { onClick: () => ref.current?.showModal(), children: trigger }),
    /* @__PURE__ */ jsxs10("dialog", { className: "ul-modal", ref, "aria-labelledby": id, children: [
      /* @__PURE__ */ jsx14("h2", { id, children: title }),
      children,
      /* @__PURE__ */ jsx14("footer", { children: /* @__PURE__ */ jsx14(Button, { variant: "secondary", onClick: () => ref.current?.close(), children: close }) })
    ] })
  ] });
}

// src/components/Tabs.tsx
import { useId as useId4, useState } from "react";
import { jsx as jsx15, jsxs as jsxs11 } from "react/jsx-runtime";
function Tabs({
  label,
  items
}) {
  const [active, set] = useState(0), id = useId4();
  const selected = Math.min(active, items.length - 1);
  return /* @__PURE__ */ jsxs11("div", { children: [
    /* @__PURE__ */ jsx15("div", { className: "ul-tabs", role: "tablist", "aria-label": label, children: items.map(({ title }, i) => /* @__PURE__ */ jsx15(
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
    items.map(({ body }, i) => /* @__PURE__ */ jsx15(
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
import { jsx as jsx16 } from "react/jsx-runtime";
function Breadcrumbs({
  items,
  label = "Breadcrumb"
}) {
  return /* @__PURE__ */ jsx16("nav", { className: "ul-crumb", "aria-label": label, children: items.map(({ title, href }, i) => /* @__PURE__ */ jsx16(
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
import { jsx as jsx17, jsxs as jsxs12 } from "react/jsx-runtime";
function Metric({
  label,
  value,
  detail
}) {
  return /* @__PURE__ */ jsxs12("div", { className: "ul-metric", children: [
    /* @__PURE__ */ jsx17("span", { children: label }),
    /* @__PURE__ */ jsx17("strong", { children: value }),
    detail
  ] });
}

// src/components/TrendChart.tsx
import { jsx as jsx18, jsxs as jsxs13 } from "react/jsx-runtime";
function TrendChart({ label, data }) {
  if (!data.length || !data.every(Number.isFinite))
    return /* @__PURE__ */ jsx18("p", { className: "ul-muted", children: "No data" });
  const low = data.reduce((a, b) => Math.min(a, b)), high = data.reduce((a, b) => Math.max(a, b));
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1;
  const points = data.map((v, i) => [
    data.length === 1 ? 240 : 8 + 464 * i / (data.length - 1),
    low === high ? 75 : 135 - 120 * (v / scale - low / scale) / (high / scale - low / scale)
  ]);
  const last = points[points.length - 1];
  return /* @__PURE__ */ jsxs13("figure", { className: "ul-chart", children: [
    /* @__PURE__ */ jsx18("figcaption", { children: label }),
    /* @__PURE__ */ jsxs13(
      "svg",
      {
        role: "img",
        "aria-label": label + ": " + data.join(", "),
        viewBox: "0 0 480 150",
        children: [
          [15, 55, 95, 135].map((y) => /* @__PURE__ */ jsx18(
            "path",
            {
              d: `M8 ${y}h464`,
              stroke: "var(--ul-line)",
              strokeDasharray: "3 4"
            },
            y
          )),
          /* @__PURE__ */ jsx18(
            "polyline",
            {
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "3",
              strokeLinejoin: "round",
              points: points.map((p) => p.join(",")).join(" ")
            }
          ),
          /* @__PURE__ */ jsx18("circle", { cx: last[0], cy: last[1], r: "5", fill: "currentColor" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs13("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsxs13("span", { children: [
        "Min ",
        low
      ] }),
      /* @__PURE__ */ jsxs13("span", { children: [
        "Max ",
        high
      ] })
    ] })
  ] });
}

// src/components/BarList.tsx
import { jsx as jsx19 } from "react/jsx-runtime";
function BarList({ items }) {
  if (!items.length || items.some((i) => !Number.isFinite(i.value) || i.value < 0))
    return /* @__PURE__ */ jsx19("p", { className: "ul-muted", children: "No data" });
  const max = items.reduce((m, i) => Math.max(m, i.value), 0) || 1;
  return /* @__PURE__ */ jsx19("div", { className: "ul-bars", children: items.map(({ label, value }, i) => /* @__PURE__ */ jsx19(
    Progress,
    {
      label: `${label} \xB7 ${value}`,
      value: 100 * (value / max)
    },
    i
  )) });
}

// src/components/DataTable.tsx
import { useState as useState2 } from "react";
import { jsx as jsx20, jsxs as jsxs14 } from "react/jsx-runtime";
function DataTable({
  caption,
  columns,
  rows
}) {
  const [sort, set] = useState2({ i: -1, dir: 1 });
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
  return /* @__PURE__ */ jsx20("div", { className: "ul-table", role: "region", "aria-label": caption, tabIndex: 0, children: /* @__PURE__ */ jsxs14("table", { children: [
    /* @__PURE__ */ jsx20("caption", { children: caption }),
    /* @__PURE__ */ jsx20("thead", { children: /* @__PURE__ */ jsx20("tr", { children: columns.map((c, i) => /* @__PURE__ */ jsx20(
      "th",
      {
        scope: "col",
        "aria-sort": sort.i === i ? sort.dir === 1 ? "ascending" : "descending" : "none",
        children: /* @__PURE__ */ jsxs14(
          "button",
          {
            type: "button",
            onClick: () => set({ i, dir: sort.i === i ? -sort.dir : 1 }),
            children: [
              c,
              " ",
              sort.i === i ? sort.dir === 1 ? "\u2191" : "\u2193" : "\u2195"
            ]
          }
        )
      },
      i
    )) }) }),
    /* @__PURE__ */ jsx20("tbody", { children: ordered.length ? ordered.map((row, i) => /* @__PURE__ */ jsx20("tr", { children: row.map((v, j) => /* @__PURE__ */ jsx20("td", { children: v }, j)) }, i)) : /* @__PURE__ */ jsx20("tr", { children: /* @__PURE__ */ jsx20("td", { colSpan: columns.length, children: "No results" }) }) })
  ] }) });
}

// src/components/Analytics.tsx
import { jsx as jsx21, jsxs as jsxs15 } from "react/jsx-runtime";
function Analytics({ label, data }) {
  return /* @__PURE__ */ jsxs15("section", { className: "ul-stack", children: [
    /* @__PURE__ */ jsx21(
      Metric,
      {
        label,
        value: data.at(-1)?.value ?? "\u2014",
        detail: data.at(-1)?.label
      }
    ),
    /* @__PURE__ */ jsx21(TrendChart, { label, data: data.map((d) => d.value) }),
    /* @__PURE__ */ jsx21(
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
import { jsx as jsx22, jsxs as jsxs16 } from "react/jsx-runtime";
function Header({ brand, children }) {
  return /* @__PURE__ */ jsxs16("header", { className: "ul-row ul-line", children: [
    /* @__PURE__ */ jsx22("strong", { children: brand }),
    /* @__PURE__ */ jsx22("nav", { className: "ul-links", children })
  ] });
}

// src/components/Hero.tsx
import { jsx as jsx23, jsxs as jsxs17 } from "react/jsx-runtime";
function Hero({
  title,
  description,
  children
}) {
  return /* @__PURE__ */ jsxs17("section", { className: "ul-hero", children: [
    /* @__PURE__ */ jsx23("h1", { children: title }),
    /* @__PURE__ */ jsx23("p", { children: description }),
    children
  ] });
}

// src/components/FeatureList.tsx
import { jsx as jsx24, jsxs as jsxs18 } from "react/jsx-runtime";
function FeatureList({
  items
}) {
  return /* @__PURE__ */ jsx24("dl", { className: "ul-features", children: items.map((item) => /* @__PURE__ */ jsxs18("div", { children: [
    /* @__PURE__ */ jsx24("dt", { children: item.title }),
    /* @__PURE__ */ jsx24("dd", { children: item.description })
  ] }, item.title)) });
}

// src/components/Pricing.tsx
import { jsx as jsx25, jsxs as jsxs19 } from "react/jsx-runtime";
function Pricing({
  title,
  price,
  features,
  children
}) {
  return /* @__PURE__ */ jsxs19("section", { className: "ul-plan", children: [
    /* @__PURE__ */ jsx25(Metric, { label: title, value: price }),
    /* @__PURE__ */ jsx25("ul", { children: features.map((f) => /* @__PURE__ */ jsx25("li", { children: f }, f)) }),
    children
  ] });
}

// src/components/Quote.tsx
import { jsx as jsx26, jsxs as jsxs20 } from "react/jsx-runtime";
function Quote({ author, children }) {
  return /* @__PURE__ */ jsxs20("figure", { className: "ul-quote", children: [
    /* @__PURE__ */ jsx26("blockquote", { children }),
    /* @__PURE__ */ jsx26("figcaption", { children: author })
  ] });
}

// src/components/CallToAction.tsx
import { jsx as jsx27, jsxs as jsxs21 } from "react/jsx-runtime";
function CallToAction({
  title,
  children
}) {
  return /* @__PURE__ */ jsxs21("section", { className: "ul-row ul-cta", children: [
    /* @__PURE__ */ jsx27("h2", { children: title }),
    children
  ] });
}

// src/components/Footer.tsx
import { jsx as jsx28, jsxs as jsxs22 } from "react/jsx-runtime";
function Footer({ credit, children }) {
  return /* @__PURE__ */ jsxs22("footer", { className: "ul-row ul-line", children: [
    /* @__PURE__ */ jsx28("small", { children: credit }),
    /* @__PURE__ */ jsx28("div", { className: "ul-links", children })
  ] });
}

// src/components/Timeline.tsx
import { jsx as jsx29, jsxs as jsxs23 } from "react/jsx-runtime";
function Timeline({
  events
}) {
  return /* @__PURE__ */ jsx29("ol", { className: "ul-timeline", children: events.map(({ date, title }, i) => /* @__PURE__ */ jsxs23("li", { children: [
    /* @__PURE__ */ jsx29("small", { children: date }),
    title
  ] }, i)) });
}

// src/components/SearchList.tsx
import { useState as useState3 } from "react";
import { jsx as jsx30, jsxs as jsxs24 } from "react/jsx-runtime";
function SearchList({
  label,
  items
}) {
  const [q, set] = useState3("");
  const filtered = items.filter(
    (s) => s.toLowerCase().includes(q.trim().toLowerCase())
  );
  return /* @__PURE__ */ jsxs24("div", { className: "ul-stack", children: [
    /* @__PURE__ */ jsx30(
      Field,
      {
        type: "search",
        label,
        value: q,
        onChange: (e) => set(e.target.value)
      }
    ),
    /* @__PURE__ */ jsxs24("div", { role: "status", children: [
      filtered.length,
      " results"
    ] }),
    /* @__PURE__ */ jsx30("ul", { children: filtered.map((s, i) => /* @__PURE__ */ jsx30("li", { children: s }, i)) })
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
  Dialog,
  EmptyState,
  FeatureList,
  Field,
  Footer,
  Header,
  Hero,
  Metric,
  Pricing,
  Progress,
  Quote,
  RadioGroup,
  SearchList,
  Select,
  Switch,
  Tabs,
  Textarea,
  Timeline,
  TrendChart
};
