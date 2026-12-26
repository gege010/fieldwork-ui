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

// src/components/AvatarGroup.tsx
import { jsx as jsx14, jsxs as jsxs10 } from "react/jsx-runtime";
var initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]).join("").toUpperCase();
function AvatarGroup({
  label,
  names,
  max = 4
}) {
  const shown = names.slice(0, max), rest = names.length - shown.length;
  return /* @__PURE__ */ jsxs10("div", { className: "ul-avatars", role: "group", "aria-label": label, children: [
    shown.map((name, i) => /* @__PURE__ */ jsx14(
      "span",
      {
        className: "ul-avatar",
        role: "img",
        "aria-label": name,
        "data-hue": i % 4,
        children: initials(name)
      },
      i
    )),
    rest > 0 && /* @__PURE__ */ jsxs10("span", { className: "ul-avatar", role: "img", "aria-label": `${rest} more`, "data-more": "", children: [
      "+",
      rest
    ] })
  ] });
}

// src/components/Progress.tsx
import { jsx as jsx15, jsxs as jsxs11 } from "react/jsx-runtime";
function Progress({ label, value }) {
  return /* @__PURE__ */ jsxs11("label", { className: "ul-field", children: [
    label,
    /* @__PURE__ */ jsx15("progress", { max: 100, value })
  ] });
}

// src/components/Accordion.tsx
import { jsx as jsx16, jsxs as jsxs12 } from "react/jsx-runtime";
function Accordion({ title, children }) {
  return /* @__PURE__ */ jsxs12("details", { className: "ul-fold", children: [
    /* @__PURE__ */ jsx16("summary", { children: title }),
    children
  ] });
}

// src/components/Menu.tsx
import { jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";
function Menu({
  label,
  items
}) {
  return /* @__PURE__ */ jsxs13("details", { className: "ul-menu", children: [
    /* @__PURE__ */ jsx17("summary", { children: label }),
    /* @__PURE__ */ jsx17("ul", { children: items.map(({ title, href }) => /* @__PURE__ */ jsx17("li", { children: /* @__PURE__ */ jsx17("a", { href, children: title }) }, href)) })
  ] });
}

// src/components/Pagination.tsx
import { jsx as jsx18, jsxs as jsxs14 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx18("nav", { className: "ul-pages", "aria-label": label, children: /* @__PURE__ */ jsxs14("ul", { children: [
    /* @__PURE__ */ jsx18("li", { children: current > 1 ? /* @__PURE__ */ jsx18("a", { href: href(current - 1), children: previous }) : /* @__PURE__ */ jsx18("span", { "aria-disabled": "true", children: previous }) }),
    shown.map((p, i) => /* @__PURE__ */ jsxs14("li", { children: [
      i > 0 && p - shown[i - 1] > 1 && /* @__PURE__ */ jsx18("span", { "aria-hidden": "true", children: "\u2026" }),
      /* @__PURE__ */ jsx18("a", { href: href(p), "aria-current": p === current ? "page" : void 0, children: p })
    ] }, p)),
    /* @__PURE__ */ jsx18("li", { children: current < total ? /* @__PURE__ */ jsx18("a", { href: href(current + 1), children: next }) : /* @__PURE__ */ jsx18("span", { "aria-disabled": "true", children: next }) })
  ] }) });
}

// src/components/Steps.tsx
import { jsx as jsx19, jsxs as jsxs15 } from "react/jsx-runtime";
function Steps({
  label,
  steps,
  current,
  done = "Completed"
}) {
  return /* @__PURE__ */ jsx19("ol", { className: "ul-steps", "aria-label": label, children: steps.map((step, i) => /* @__PURE__ */ jsxs15(
    "li",
    {
      "data-state": i < current ? "done" : i === current ? "current" : "upcoming",
      "aria-current": i === current ? "step" : void 0,
      children: [
        i < current && /* @__PURE__ */ jsxs15("span", { className: "ul-sr", children: [
          done,
          ": "
        ] }),
        step
      ]
    },
    i
  )) });
}

// src/components/Sidebar.tsx
import { useId as useId3 } from "react";
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";
function Sidebar({
  label,
  sections
}) {
  const id = useId3();
  return /* @__PURE__ */ jsx20("nav", { className: "ul-sidebar", "aria-label": label, children: sections.map((s, i) => /* @__PURE__ */ jsxs16("div", { children: [
    /* @__PURE__ */ jsx20("span", { className: "ul-sidebar-title", id: id + i, children: s.title }),
    /* @__PURE__ */ jsx20("ul", { "aria-labelledby": id + i, children: s.items.map((item) => /* @__PURE__ */ jsx20("li", { children: /* @__PURE__ */ jsxs16("a", { href: item.href, "aria-current": item.current ? "page" : void 0, children: [
      /* @__PURE__ */ jsx20("span", { children: item.title }),
      item.count !== void 0 && /* @__PURE__ */ jsx20("span", { className: "ul-count", children: item.count })
    ] }) }, item.href)) })
  ] }, s.title)) });
}

// src/components/CommandPalette.tsx
import { useEffect, useId as useId4, useRef, useState as useState2 } from "react";
import { Fragment, jsx as jsx21, jsxs as jsxs17 } from "react/jsx-runtime";
function CommandPalette({
  label,
  groups,
  onSelect
}) {
  const ref = useRef(null), id = useId4(), [q, setQ] = useState2(""), [active, setActive] = useState2(0);
  const match = (s) => s.toLowerCase().includes(q.trim().toLowerCase());
  const shown = groups.map((g) => ({ ...g, items: g.items.filter(match) })).filter((g) => g.items.length);
  const flat = shown.flatMap((g) => g.items);
  const open = () => {
    setQ("");
    setActive(0);
    ref.current?.showModal();
  };
  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  const run = (c) => {
    ref.current?.close();
    onSelect?.(c);
  };
  let n = -1;
  return /* @__PURE__ */ jsxs17(Fragment, { children: [
    /* @__PURE__ */ jsxs17("button", { type: "button", className: "ul-command-trigger", onClick: open, children: [
      label,
      /* @__PURE__ */ jsx21("kbd", { children: "Ctrl K" })
    ] }),
    /* @__PURE__ */ jsxs17("dialog", { className: "ul-modal ul-command", ref, "aria-label": label, children: [
      /* @__PURE__ */ jsx21(
        "input",
        {
          role: "combobox",
          "aria-expanded": "true",
          "aria-controls": id + "l",
          "aria-autocomplete": "list",
          "aria-label": label,
          "aria-activedescendant": flat[active] ? `${id}o${active}` : void 0,
          placeholder: "Type a command",
          value: q,
          onChange: (e) => {
            setQ(e.target.value);
            setActive(0);
          },
          onKeyDown: (e) => {
            const len = flat.length || 1;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => (a + (e.key === "ArrowDown" ? 1 : len - 1)) % len);
            } else if (e.key === "Enter" && flat[active]) {
              e.preventDefault();
              run(flat[active]);
            }
          }
        }
      ),
      /* @__PURE__ */ jsxs17("div", { role: "listbox", id: id + "l", "aria-label": "Commands", children: [
        shown.map((g) => /* @__PURE__ */ jsxs17("div", { role: "group", "aria-labelledby": id + g.title, children: [
          /* @__PURE__ */ jsx21("div", { className: "ul-command-group", id: id + g.title, role: "presentation", children: g.title }),
          g.items.map((c) => {
            n++;
            const i = n;
            return /* @__PURE__ */ jsx21(
              "div",
              {
                role: "option",
                id: `${id}o${i}`,
                "aria-selected": i === active,
                onMouseDown: (e) => {
                  e.preventDefault();
                  run(c);
                },
                children: c
              },
              c
            );
          })
        ] }, g.title)),
        flat.length === 0 && /* @__PURE__ */ jsx21("p", { role: "status", children: "No matching commands" })
      ] })
    ] })
  ] });
}

// src/components/Dialog.tsx
import { useId as useId5, useRef as useRef2 } from "react";
import { Fragment as Fragment2, jsx as jsx22, jsxs as jsxs18 } from "react/jsx-runtime";
function Dialog({
  trigger,
  title,
  children,
  close = "Close"
}) {
  const ref = useRef2(null), id = useId5();
  return /* @__PURE__ */ jsxs18(Fragment2, { children: [
    /* @__PURE__ */ jsx22(Button, { onClick: () => ref.current?.showModal(), children: trigger }),
    /* @__PURE__ */ jsxs18("dialog", { className: "ul-modal", ref, "aria-labelledby": id, children: [
      /* @__PURE__ */ jsx22("h2", { id, children: title }),
      children,
      /* @__PURE__ */ jsx22("footer", { children: /* @__PURE__ */ jsx22(Button, { variant: "secondary", onClick: () => ref.current?.close(), children: close }) })
    ] })
  ] });
}

// src/components/Drawer.tsx
import { useId as useId6, useRef as useRef3 } from "react";
import { Fragment as Fragment3, jsx as jsx23, jsxs as jsxs19 } from "react/jsx-runtime";
function Drawer({
  trigger,
  title,
  children,
  close = "Done",
  side = "end"
}) {
  const ref = useRef3(null), id = useId6();
  return /* @__PURE__ */ jsxs19(Fragment3, { children: [
    /* @__PURE__ */ jsx23(Button, { variant: "secondary", onClick: () => ref.current?.showModal(), children: trigger }),
    /* @__PURE__ */ jsxs19(
      "dialog",
      {
        className: "ul-modal ul-drawer",
        "data-side": side,
        ref,
        "aria-labelledby": id,
        children: [
          /* @__PURE__ */ jsx23("h2", { id, children: title }),
          children,
          /* @__PURE__ */ jsx23("footer", { children: /* @__PURE__ */ jsx23(Button, { onClick: () => ref.current?.close(), children: close }) })
        ]
      }
    )
  ] });
}

// src/components/Popover.tsx
import { useEffect as useEffect2, useRef as useRef4 } from "react";
import { jsx as jsx24, jsxs as jsxs20 } from "react/jsx-runtime";
function Popover({
  label,
  title,
  children
}) {
  const ref = useRef4(null);
  useEffect2(() => {
    const close = (e) => {
      const el = ref.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        el.open = false;
        el.querySelector("summary")?.focus();
      } else if (!el.contains(e.target)) el.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return /* @__PURE__ */ jsxs20("details", { className: "ul-popover", ref, children: [
    /* @__PURE__ */ jsx24("summary", { children: label }),
    /* @__PURE__ */ jsxs20("div", { role: "group", "aria-label": title, children: [
      /* @__PURE__ */ jsx24("strong", { children: title }),
      children
    ] })
  ] });
}

// src/components/Tooltip.tsx
import {
  cloneElement,
  useId as useId7,
  useState as useState3
} from "react";
import { jsx as jsx25, jsxs as jsxs21 } from "react/jsx-runtime";
function Tooltip({
  tip,
  children
}) {
  const id = useId7(), [hidden, hide] = useState3(false);
  return /* @__PURE__ */ jsxs21(
    "span",
    {
      className: "ul-tip",
      "data-dismissed": hidden || void 0,
      onKeyDown: (e) => e.key === "Escape" && hide(true),
      onMouseLeave: () => hide(false),
      onBlur: () => hide(false),
      children: [
        cloneElement(children, { "aria-describedby": id }),
        /* @__PURE__ */ jsx25("span", { role: "tooltip", id, children: tip })
      ]
    }
  );
}

// src/components/Card.tsx
import { jsx as jsx26, jsxs as jsxs22 } from "react/jsx-runtime";
function Card({
  title,
  description,
  meta,
  media,
  footer,
  href,
  variant = "outline",
  children
}) {
  return /* @__PURE__ */ jsxs22("article", { className: "ul-card", "data-variant": variant, children: [
    media && /* @__PURE__ */ jsx26("div", { className: "ul-card-media", children: media }),
    /* @__PURE__ */ jsxs22("div", { className: "ul-card-body", children: [
      /* @__PURE__ */ jsx26("h3", { children: href ? /* @__PURE__ */ jsx26("a", { href, children: title }) : title }),
      meta && /* @__PURE__ */ jsx26("small", { children: meta }),
      description && /* @__PURE__ */ jsx26("p", { children: description }),
      children
    ] }),
    footer && /* @__PURE__ */ jsx26("footer", { children: footer })
  ] });
}

// src/components/Tabs.tsx
import { useId as useId8, useState as useState4 } from "react";
import { jsx as jsx27, jsxs as jsxs23 } from "react/jsx-runtime";
function Tabs({
  label,
  items
}) {
  const [active, set] = useState4(0), id = useId8();
  const selected = Math.min(active, items.length - 1);
  return /* @__PURE__ */ jsxs23("div", { children: [
    /* @__PURE__ */ jsx27("div", { className: "ul-tabs", role: "tablist", "aria-label": label, children: items.map(({ title }, i) => /* @__PURE__ */ jsx27(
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
    items.map(({ body }, i) => /* @__PURE__ */ jsx27(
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
import { jsx as jsx28 } from "react/jsx-runtime";
function Breadcrumbs({
  items,
  label = "Breadcrumb"
}) {
  return /* @__PURE__ */ jsx28("nav", { className: "ul-crumb", "aria-label": label, children: items.map(({ title, href }, i) => /* @__PURE__ */ jsx28(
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
import { jsx as jsx29, jsxs as jsxs24 } from "react/jsx-runtime";
function Metric({
  label,
  value,
  detail
}) {
  return /* @__PURE__ */ jsxs24("div", { className: "ul-metric", children: [
    /* @__PURE__ */ jsx29("span", { children: label }),
    /* @__PURE__ */ jsx29("strong", { children: value }),
    detail
  ] });
}

// src/components/StatCard.tsx
import { jsx as jsx30, jsxs as jsxs25 } from "react/jsx-runtime";
function StatCard({
  label,
  value,
  delta,
  trend = "up",
  good,
  data,
  detail
}) {
  const positive = good ?? trend === "up";
  let line = "";
  if (data && data.length > 1) {
    const min = Math.min(...data), span = Math.max(...data) - min || 1;
    line = data.map(
      (v, i) => `${(i / (data.length - 1) * 100).toFixed(1)},${(28 - (v - min) / span * 24).toFixed(1)}`
    ).join(" ");
  }
  return /* @__PURE__ */ jsxs25("div", { className: "ul-stat", children: [
    /* @__PURE__ */ jsxs25("div", { className: "ul-stat-head", children: [
      /* @__PURE__ */ jsx30("span", { children: label }),
      delta && /* @__PURE__ */ jsxs25(
        "span",
        {
          className: "ul-delta",
          "data-tone": positive ? "positive" : "negative",
          children: [
            /* @__PURE__ */ jsx30("span", { "aria-hidden": "true", children: trend === "up" ? "\u2191" : "\u2193" }),
            delta
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx30("strong", { children: value }),
    line && /* @__PURE__ */ jsxs25("svg", { viewBox: "0 0 100 30", preserveAspectRatio: "none", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx30("polygon", { className: "ul-stat-area", points: `0,30 ${line} 100,30` }),
      /* @__PURE__ */ jsx30(
        "polyline",
        {
          points: line,
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "2",
          vectorEffect: "non-scaling-stroke",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      )
    ] }),
    detail && /* @__PURE__ */ jsx30("small", { children: detail })
  ] });
}

// src/components/TrendChart.tsx
import { jsx as jsx31, jsxs as jsxs26 } from "react/jsx-runtime";
function TrendChart({ label, data }) {
  if (!data.length || !data.every(Number.isFinite))
    return /* @__PURE__ */ jsx31("p", { className: "ul-muted", children: "No data" });
  const low = data.reduce((a, b) => Math.min(a, b)), high = data.reduce((a, b) => Math.max(a, b));
  const scale = Math.max(Math.abs(low), Math.abs(high)) || 1;
  const points = data.map((v, i) => [
    data.length === 1 ? 240 : 8 + 464 * i / (data.length - 1),
    low === high ? 75 : 135 - 120 * (v / scale - low / scale) / (high / scale - low / scale)
  ]);
  const last = points[points.length - 1];
  return /* @__PURE__ */ jsxs26("figure", { className: "ul-chart", children: [
    /* @__PURE__ */ jsx31("figcaption", { children: label }),
    /* @__PURE__ */ jsxs26(
      "svg",
      {
        role: "img",
        "aria-label": label + ": " + data.join(", "),
        viewBox: "0 0 480 150",
        children: [
          [15, 55, 95, 135].map((y) => /* @__PURE__ */ jsx31(
            "path",
            {
              d: `M8 ${y}h464`,
              stroke: "var(--ul-line)",
              strokeDasharray: "2 5",
              strokeLinecap: "round"
            },
            y
          )),
          points.length > 1 && /* @__PURE__ */ jsx31(
            "path",
            {
              className: "ul-chart-area",
              d: `M${points[0][0]} 135L${points.map((p) => p.join(" ")).join("L")}L${last[0]} 135Z`
            }
          ),
          /* @__PURE__ */ jsx31(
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
          /* @__PURE__ */ jsx31("circle", { className: "ul-chart-halo", cx: last[0], cy: last[1], r: "10" }),
          /* @__PURE__ */ jsx31(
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
    /* @__PURE__ */ jsxs26("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsxs26("span", { children: [
        "Min ",
        low
      ] }),
      /* @__PURE__ */ jsxs26("span", { children: [
        "Max ",
        high
      ] })
    ] })
  ] });
}

// src/components/BarList.tsx
import { jsx as jsx32 } from "react/jsx-runtime";
function BarList({ items }) {
  if (!items.length || items.some((i) => !Number.isFinite(i.value) || i.value < 0))
    return /* @__PURE__ */ jsx32("p", { className: "ul-muted", children: "No data" });
  const max = items.reduce((m, i) => Math.max(m, i.value), 0) || 1;
  return /* @__PURE__ */ jsx32("div", { className: "ul-bars", children: items.map(({ label, value }, i) => /* @__PURE__ */ jsx32(
    Progress,
    {
      label: `${label} \xB7 ${value}`,
      value: 100 * (value / max)
    },
    i
  )) });
}

// src/components/DataTable.tsx
import { useState as useState5 } from "react";
import { jsx as jsx33, jsxs as jsxs27 } from "react/jsx-runtime";
function DataTable({
  caption,
  columns,
  rows
}) {
  const [sort, set] = useState5({ i: -1, dir: 1 });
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
  return /* @__PURE__ */ jsx33("div", { className: "ul-table", role: "region", "aria-label": caption, tabIndex: 0, children: /* @__PURE__ */ jsxs27("table", { children: [
    /* @__PURE__ */ jsx33("caption", { children: caption }),
    /* @__PURE__ */ jsx33("thead", { children: /* @__PURE__ */ jsx33("tr", { children: columns.map((c, i) => /* @__PURE__ */ jsx33(
      "th",
      {
        scope: "col",
        "aria-sort": sort.i === i ? sort.dir === 1 ? "ascending" : "descending" : "none",
        children: /* @__PURE__ */ jsxs27(
          "button",
          {
            type: "button",
            onClick: () => set({ i, dir: sort.i === i ? -sort.dir : 1 }),
            children: [
              c,
              " ",
              /* @__PURE__ */ jsx33("span", { "aria-hidden": "true", children: sort.i === i ? sort.dir === 1 ? "\u2191" : "\u2193" : "\u2195" })
            ]
          }
        )
      },
      i
    )) }) }),
    /* @__PURE__ */ jsx33("tbody", { children: ordered.length ? ordered.map((row, i) => /* @__PURE__ */ jsx33("tr", { children: row.map((v, j) => /* @__PURE__ */ jsx33("td", { children: v }, j)) }, i)) : /* @__PURE__ */ jsx33("tr", { children: /* @__PURE__ */ jsx33("td", { colSpan: columns.length, children: "No results" }) }) })
  ] }) });
}

// src/components/Analytics.tsx
import { jsx as jsx34, jsxs as jsxs28 } from "react/jsx-runtime";
function Analytics({ label, data }) {
  return /* @__PURE__ */ jsxs28("section", { className: "ul-stack", children: [
    /* @__PURE__ */ jsx34(
      Metric,
      {
        label,
        value: data.at(-1)?.value ?? "\u2014",
        detail: data.at(-1)?.label
      }
    ),
    /* @__PURE__ */ jsx34(TrendChart, { label, data: data.map((d) => d.value) }),
    /* @__PURE__ */ jsx34(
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
import { jsx as jsx35, jsxs as jsxs29 } from "react/jsx-runtime";
function Header({ brand, children }) {
  return /* @__PURE__ */ jsxs29("header", { className: "ul-row ul-line", children: [
    /* @__PURE__ */ jsx35("strong", { children: brand }),
    /* @__PURE__ */ jsx35("nav", { className: "ul-links", children })
  ] });
}

// src/components/Hero.tsx
import { jsx as jsx36, jsxs as jsxs30 } from "react/jsx-runtime";
function Hero({
  title,
  description,
  children
}) {
  return /* @__PURE__ */ jsxs30("section", { className: "ul-hero", children: [
    /* @__PURE__ */ jsx36("h1", { children: title }),
    /* @__PURE__ */ jsx36("p", { children: description }),
    children
  ] });
}

// src/components/FeatureList.tsx
import { jsx as jsx37, jsxs as jsxs31 } from "react/jsx-runtime";
function FeatureList({
  items
}) {
  return /* @__PURE__ */ jsx37("dl", { className: "ul-features", children: items.map((item) => /* @__PURE__ */ jsxs31("div", { children: [
    /* @__PURE__ */ jsx37("dt", { children: item.title }),
    /* @__PURE__ */ jsx37("dd", { children: item.description })
  ] }, item.title)) });
}

// src/components/Pricing.tsx
import { jsx as jsx38, jsxs as jsxs32 } from "react/jsx-runtime";
function Pricing({
  title,
  price,
  features,
  children
}) {
  return /* @__PURE__ */ jsxs32("section", { className: "ul-plan", children: [
    /* @__PURE__ */ jsx38(Metric, { label: title, value: price }),
    /* @__PURE__ */ jsx38("ul", { children: features.map((f) => /* @__PURE__ */ jsx38("li", { children: f }, f)) }),
    children
  ] });
}

// src/components/Quote.tsx
import { jsx as jsx39, jsxs as jsxs33 } from "react/jsx-runtime";
function Quote({ author, children }) {
  return /* @__PURE__ */ jsxs33("figure", { className: "ul-quote", children: [
    /* @__PURE__ */ jsx39("blockquote", { children }),
    /* @__PURE__ */ jsx39("figcaption", { children: author })
  ] });
}

// src/components/CallToAction.tsx
import { jsx as jsx40, jsxs as jsxs34 } from "react/jsx-runtime";
function CallToAction({
  title,
  children
}) {
  return /* @__PURE__ */ jsxs34("section", { className: "ul-row ul-cta", children: [
    /* @__PURE__ */ jsx40("h2", { children: title }),
    children
  ] });
}

// src/components/Footer.tsx
import { jsx as jsx41, jsxs as jsxs35 } from "react/jsx-runtime";
function Footer({ credit, children }) {
  return /* @__PURE__ */ jsxs35("footer", { className: "ul-row ul-line", children: [
    /* @__PURE__ */ jsx41("small", { children: credit }),
    /* @__PURE__ */ jsx41("div", { className: "ul-links", children })
  ] });
}

// src/components/Timeline.tsx
import { jsx as jsx42, jsxs as jsxs36 } from "react/jsx-runtime";
function Timeline({
  events
}) {
  return /* @__PURE__ */ jsx42("ol", { className: "ul-timeline", children: events.map(({ date, title }, i) => /* @__PURE__ */ jsxs36("li", { children: [
    /* @__PURE__ */ jsx42("small", { children: date }),
    title
  ] }, i)) });
}

// src/components/DescriptionList.tsx
import { jsx as jsx43, jsxs as jsxs37 } from "react/jsx-runtime";
function DescriptionList({
  items
}) {
  return /* @__PURE__ */ jsx43("dl", { className: "ul-dl", children: items.map(({ term, detail }) => /* @__PURE__ */ jsxs37("div", { children: [
    /* @__PURE__ */ jsx43("dt", { children: term }),
    /* @__PURE__ */ jsx43("dd", { children: detail })
  ] }, term)) });
}

// src/components/SearchList.tsx
import { useState as useState6 } from "react";
import { jsx as jsx44, jsxs as jsxs38 } from "react/jsx-runtime";
function SearchList({
  label,
  items
}) {
  const [q, set] = useState6("");
  const filtered = items.filter(
    (s) => s.toLowerCase().includes(q.trim().toLowerCase())
  );
  return /* @__PURE__ */ jsxs38("div", { className: "ul-stack", children: [
    /* @__PURE__ */ jsx44(
      Field,
      {
        type: "search",
        label,
        value: q,
        onChange: (e) => set(e.target.value)
      }
    ),
    /* @__PURE__ */ jsxs38("div", { role: "status", children: [
      filtered.length,
      " results"
    ] }),
    /* @__PURE__ */ jsx44("ul", { children: filtered.map((s, i) => /* @__PURE__ */ jsx44("li", { children: s }, i)) })
  ] });
}

// src/components/SegmentedControl.tsx
import { useId as useId9 } from "react";
import { jsx as jsx45, jsxs as jsxs39 } from "react/jsx-runtime";
function SegmentedControl({
  label,
  options,
  name,
  defaultValue,
  onChange
}) {
  const id = useId9();
  return /* @__PURE__ */ jsxs39("fieldset", { className: "ul-segmented", children: [
    /* @__PURE__ */ jsx45("legend", { children: label }),
    /* @__PURE__ */ jsx45("div", { children: options.map((o) => /* @__PURE__ */ jsxs39("label", { children: [
      /* @__PURE__ */ jsx45(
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
import { useId as useId10, useState as useState7 } from "react";
import { jsx as jsx46, jsxs as jsxs40 } from "react/jsx-runtime";
function Slider({
  label,
  unit = "",
  min = 0,
  max = 100,
  defaultValue,
  onChange,
  ...props
}) {
  const id = useId10();
  const [value, set] = useState7(defaultValue ?? min);
  return /* @__PURE__ */ jsxs40("div", { className: "ul-slider", "data-ul-slider": true, children: [
    /* @__PURE__ */ jsx46("label", { htmlFor: id, children: label }),
    /* @__PURE__ */ jsxs40("output", { htmlFor: id, "data-unit": unit, children: [
      value,
      unit
    ] }),
    /* @__PURE__ */ jsx46(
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

// src/components/Combobox.tsx
import { useId as useId11, useState as useState8 } from "react";
import { jsx as jsx47, jsxs as jsxs41 } from "react/jsx-runtime";
function Combobox({
  label,
  options,
  hint,
  placeholder,
  onSelect
}) {
  const id = useId11(), [q, setQ] = useState8(""), [open, setOpen] = useState8(false), [active, setActive] = useState8(0);
  const shown = options.filter(
    (o) => o.toLowerCase().includes(q.trim().toLowerCase())
  );
  const pick = (v) => {
    setQ(v);
    setOpen(false);
    onSelect?.(v);
  };
  return /* @__PURE__ */ jsxs41("div", { className: "ul-combo", children: [
    /* @__PURE__ */ jsxs41("label", { className: "ul-field", children: [
      label,
      /* @__PURE__ */ jsx47(
        "input",
        {
          role: "combobox",
          "aria-expanded": open && shown.length > 0,
          "aria-controls": id + "l",
          "aria-autocomplete": "list",
          "aria-activedescendant": open && shown[active] ? `${id}o${active}` : void 0,
          "aria-describedby": hint ? id + "h" : void 0,
          autoComplete: "off",
          placeholder,
          value: q,
          onChange: (e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(0);
          },
          onFocus: () => setOpen(true),
          onBlur: () => setTimeout(() => setOpen(false), 120),
          onKeyDown: (e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setOpen(true);
              const n = shown.length || 1;
              setActive((a) => (a + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
            } else if (e.key === "Enter" && open && shown[active]) {
              e.preventDefault();
              pick(shown[active]);
            } else if (e.key === "Escape") setOpen(false);
          }
        }
      ),
      hint && /* @__PURE__ */ jsx47("small", { id: id + "h", children: hint })
    ] }),
    /* @__PURE__ */ jsx47(
      "ul",
      {
        role: "listbox",
        id: id + "l",
        "aria-label": label,
        hidden: !open || shown.length === 0,
        children: shown.map((o, i) => /* @__PURE__ */ jsx47(
          "li",
          {
            role: "option",
            id: `${id}o${i}`,
            "aria-selected": i === active,
            onMouseDown: (e) => {
              e.preventDefault();
              pick(o);
            },
            children: o
          },
          o
        ))
      }
    )
  ] });
}

// src/components/DatePicker.tsx
import { useEffect as useEffect3, useId as useId12, useRef as useRef5, useState as useState9 } from "react";
import { jsx as jsx48, jsxs as jsxs42 } from "react/jsx-runtime";
var MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
var iso = (d) => d.toISOString().slice(0, 10);
var parse = (s) => {
  const d = /* @__PURE__ */ new Date(s + "T00:00:00Z");
  return Number.isNaN(d.getTime()) ? null : d;
};
var add = (s, days) => {
  const d = parse(s);
  d.setUTCDate(d.getUTCDate() + days);
  return iso(d);
};
function weeks(year, month) {
  const first = new Date(Date.UTC(year, month, 1)), pad = (first.getUTCDay() + 6) % 7, count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate(), cells = Array(pad).fill(null);
  for (let d = 1; d <= count; d++) cells.push(iso(new Date(Date.UTC(year, month, d))));
  while (cells.length % 7) cells.push(null);
  const out = [];
  for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
  return out;
}
function DatePicker({
  label,
  value: initial,
  hint = "Format: YYYY-MM-DD",
  onChange
}) {
  const id = useId12(), pop = useRef5(null), grid = useRef5(null), start = initial && parse(initial) ? initial : iso(/* @__PURE__ */ new Date()), [value, setValue] = useState9(initial ?? ""), [focus, setFocus] = useState9(start), [moved, setMoved] = useState9(false);
  const f = parse(focus), year = f.getUTCFullYear(), month = f.getUTCMonth(), title = `${MONTHS[month]} ${year}`;
  useEffect3(() => {
    if (moved) grid.current?.querySelector(`[data-date="${focus}"]`)?.focus();
  }, [focus, moved]);
  const choose = (d) => {
    setValue(d);
    setFocus(d);
    onChange?.(d);
    if (pop.current) pop.current.open = false;
    pop.current?.querySelector("summary")?.focus();
  };
  const shift = (months) => {
    const d = new Date(Date.UTC(year, month + months, 1));
    setMoved(false);
    setFocus(iso(d));
  };
  return /* @__PURE__ */ jsxs42("div", { className: "ul-date", children: [
    /* @__PURE__ */ jsxs42("label", { className: "ul-field", children: [
      label,
      /* @__PURE__ */ jsx48(
        "input",
        {
          value,
          inputMode: "numeric",
          placeholder: "YYYY-MM-DD",
          "aria-describedby": id + "h",
          onChange: (e) => {
            setValue(e.target.value);
            if (parse(e.target.value)) setFocus(e.target.value);
          }
        }
      ),
      /* @__PURE__ */ jsx48("small", { id: id + "h", children: hint })
    ] }),
    /* @__PURE__ */ jsxs42("details", { className: "ul-popover", ref: pop, children: [
      /* @__PURE__ */ jsx48("summary", { "aria-label": `Choose ${label.toLowerCase()}`, children: "Calendar" }),
      /* @__PURE__ */ jsxs42("div", { role: "group", "aria-label": label, className: "ul-cal", "data-view": iso(f).slice(0, 7), children: [
        /* @__PURE__ */ jsxs42("div", { className: "ul-cal-head", children: [
          /* @__PURE__ */ jsx48("button", { type: "button", "aria-label": "Previous month", onClick: () => shift(-1), children: /* @__PURE__ */ jsx48("span", { "aria-hidden": "true", children: "\u2039" }) }),
          /* @__PURE__ */ jsx48("strong", { "aria-live": "polite", children: title }),
          /* @__PURE__ */ jsx48("button", { type: "button", "aria-label": "Next month", onClick: () => shift(1), children: /* @__PURE__ */ jsx48("span", { "aria-hidden": "true", children: "\u203A" }) })
        ] }),
        /* @__PURE__ */ jsxs42("table", { role: "grid", "aria-label": title, ref: grid, children: [
          /* @__PURE__ */ jsx48("thead", { children: /* @__PURE__ */ jsx48("tr", { children: DAYS.map((d) => /* @__PURE__ */ jsx48("th", { scope: "col", abbr: d, children: d.slice(0, 2) }, d)) }) }),
          /* @__PURE__ */ jsx48("tbody", { children: weeks(year, month).map((w, i) => /* @__PURE__ */ jsx48("tr", { children: w.map(
            (d, j) => d ? /* @__PURE__ */ jsx48("td", { children: /* @__PURE__ */ jsx48(
              "button",
              {
                type: "button",
                "data-date": d,
                tabIndex: d === focus ? 0 : -1,
                "aria-pressed": d === value,
                "aria-label": `${+d.slice(8)} ${MONTHS[month]} ${year}`,
                onClick: () => choose(d),
                onKeyDown: (e) => {
                  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
                  if (step) {
                    e.preventDefault();
                    setMoved(true);
                    setFocus(add(d, step));
                  }
                },
                children: +d.slice(8)
              }
            ) }, j) : /* @__PURE__ */ jsx48("td", {}, j)
          ) }, i)) })
        ] })
      ] })
    ] })
  ] });
}

// src/components/FileUpload.tsx
import { useId as useId13, useState as useState10 } from "react";
import { jsx as jsx49, jsxs as jsxs43 } from "react/jsx-runtime";
var size = (n) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`;
function FileUpload({
  label,
  hint,
  files: initial = [],
  ...props
}) {
  const id = useId13(), [files, setFiles] = useState10(initial);
  return /* @__PURE__ */ jsxs43("div", { className: "ul-upload", children: [
    /* @__PURE__ */ jsxs43("label", { className: "ul-drop", children: [
      /* @__PURE__ */ jsx49(
        "input",
        {
          ...props,
          type: "file",
          "aria-describedby": hint ? id : void 0,
          onChange: (e) => {
            setFiles([...e.target.files ?? []].map((f) => ({ name: f.name, size: f.size })));
            props.onChange?.(e);
          }
        }
      ),
      /* @__PURE__ */ jsx49("span", { className: "ul-drop-mark", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx49("strong", { children: label }),
      hint && /* @__PURE__ */ jsx49("small", { id, children: hint })
    ] }),
    /* @__PURE__ */ jsx49("ul", { className: "ul-files", "aria-label": "Selected files", "aria-live": "polite", children: files.map((f) => /* @__PURE__ */ jsxs43("li", { children: [
      /* @__PURE__ */ jsx49("span", { children: f.name }),
      /* @__PURE__ */ jsx49("small", { children: size(f.size) })
    ] }, f.name)) })
  ] });
}
export {
  Accordion,
  Alert,
  Analytics,
  Avatar,
  AvatarGroup,
  Badge,
  BarList,
  Breadcrumbs,
  Button,
  CallToAction,
  Card,
  Checkbox,
  Combobox,
  CommandPalette,
  DataTable,
  DatePicker,
  DescriptionList,
  Dialog,
  Drawer,
  EmptyState,
  FeatureList,
  Field,
  FileUpload,
  Footer,
  Header,
  Hero,
  Menu,
  Metric,
  Pagination,
  Popover,
  Pricing,
  Progress,
  Quote,
  RadioGroup,
  SearchList,
  SegmentedControl,
  Select,
  Sidebar,
  Skeleton,
  Slider,
  StatCard,
  Steps,
  Switch,
  Tabs,
  Textarea,
  Timeline,
  Toast,
  Tooltip,
  TrendChart
};
