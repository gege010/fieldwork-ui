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
import { useId as useId2, useState } from "react";
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
function Textarea({
  label,
  count = false,
  ...p
}) {
  const id = useId2(), [used, set] = useState(String(p.value ?? p.defaultValue ?? "").length), limit = count ? p.maxLength : void 0, length = p.value === void 0 ? used : String(p.value).length;
  return /* @__PURE__ */ jsxs2("label", { className: "ul-field", children: [
    label,
    /* @__PURE__ */ jsx3(
      "textarea",
      {
        ...p,
        "aria-describedby": [p["aria-describedby"], limit && id].filter(Boolean).join(" ") || void 0,
        onChange: (e) => {
          set(e.target.value.length);
          p.onChange?.(e);
        }
      }
    ),
    limit && /* @__PURE__ */ jsxs2("small", { id, "data-ul-count": limit, children: [
      limit - length,
      " characters left"
    ] })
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
import { useId as useId3 } from "react";
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
function RadioGroup({
  label,
  options,
  name
}) {
  const id = useId3();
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
import { useState as useState2 } from "react";
import { jsx as jsx12, jsxs as jsxs9 } from "react/jsx-runtime";
function Toast({
  title,
  children,
  tone = "neutral",
  dismiss = "Dismiss",
  onDismiss
}) {
  const [open, set] = useState2(true);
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
import { useId as useId4 } from "react";
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";
function Sidebar({
  label,
  sections
}) {
  const id = useId4();
  return /* @__PURE__ */ jsx20("nav", { className: "ul-sidebar", "aria-label": label, children: sections.map((s, i) => /* @__PURE__ */ jsxs16("div", { children: [
    /* @__PURE__ */ jsx20("span", { className: "ul-sidebar-title", id: id + i, children: s.title }),
    /* @__PURE__ */ jsx20("ul", { "aria-labelledby": id + i, children: s.items.map((item) => /* @__PURE__ */ jsx20("li", { children: /* @__PURE__ */ jsxs16("a", { href: item.href, "aria-current": item.current ? "page" : void 0, children: [
      /* @__PURE__ */ jsx20("span", { children: item.title }),
      item.count !== void 0 && /* @__PURE__ */ jsx20("span", { className: "ul-count", children: item.count })
    ] }) }, item.href)) })
  ] }, s.title)) });
}

// src/components/CommandPalette.tsx
import { useEffect, useId as useId5, useRef, useState as useState3 } from "react";
import { Fragment, jsx as jsx21, jsxs as jsxs17 } from "react/jsx-runtime";
function CommandPalette({
  label,
  groups,
  onSelect
}) {
  const ref = useRef(null), id = useId5(), [q, setQ] = useState3(""), [active, setActive] = useState3(0);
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
import { useId as useId6, useRef as useRef2 } from "react";
import { Fragment as Fragment2, jsx as jsx22, jsxs as jsxs18 } from "react/jsx-runtime";
function Dialog({
  trigger,
  title,
  children,
  close = "Close"
}) {
  const ref = useRef2(null), id = useId6();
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
import { useId as useId7, useRef as useRef3 } from "react";
import { Fragment as Fragment3, jsx as jsx23, jsxs as jsxs19 } from "react/jsx-runtime";
function Drawer({
  trigger,
  title,
  children,
  close = "Done",
  side = "end"
}) {
  const ref = useRef3(null), id = useId7();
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
  useId as useId8,
  useState as useState4
} from "react";
import { jsx as jsx25, jsxs as jsxs21 } from "react/jsx-runtime";
function Tooltip({
  tip,
  children
}) {
  const id = useId8(), [hidden, hide] = useState4(false);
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
import { useId as useId9, useState as useState5 } from "react";
import { jsx as jsx27, jsxs as jsxs23 } from "react/jsx-runtime";
function Tabs({
  label,
  items
}) {
  const [active, set] = useState5(0), id = useId9();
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
  const scale2 = Math.max(Math.abs(low), Math.abs(high)) || 1;
  const points = data.map((v, i) => [
    data.length === 1 ? 240 : 8 + 464 * i / (data.length - 1),
    low === high ? 75 : 135 - 120 * (v / scale2 - low / scale2) / (high / scale2 - low / scale2)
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
import { useState as useState6 } from "react";
import { jsx as jsx33, jsxs as jsxs27 } from "react/jsx-runtime";
function DataTable({
  caption,
  columns,
  rows
}) {
  const [sort, set] = useState6({ i: -1, dir: 1 });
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
import { useState as useState7 } from "react";
import { jsx as jsx44, jsxs as jsxs38 } from "react/jsx-runtime";
function SearchList({
  label,
  items
}) {
  const [q, set] = useState7("");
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
import { useId as useId10 } from "react";
import { jsx as jsx45, jsxs as jsxs39 } from "react/jsx-runtime";
function SegmentedControl({
  label,
  options,
  name,
  defaultValue,
  onChange
}) {
  const id = useId10();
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
import { useId as useId11, useState as useState8 } from "react";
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
  const id = useId11();
  const [value, set] = useState8(defaultValue ?? min);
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
import { useId as useId12, useState as useState9 } from "react";
import { jsx as jsx47, jsxs as jsxs41 } from "react/jsx-runtime";
function Combobox({
  label,
  options,
  hint,
  placeholder,
  onSelect
}) {
  const id = useId12(), [q, setQ] = useState9(""), [open, setOpen] = useState9(false), [active, setActive] = useState9(0);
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
import { useEffect as useEffect3, useId as useId13, useRef as useRef5, useState as useState10 } from "react";

// src/components/dates.ts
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
var DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];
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
  for (let d = 1; d <= count; d++)
    cells.push(iso(new Date(Date.UTC(year, month, d))));
  while (cells.length % 7) cells.push(null);
  const out = [];
  for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
  return out;
}

// src/components/DatePicker.tsx
import { jsx as jsx48, jsxs as jsxs42 } from "react/jsx-runtime";
function DatePicker({
  label,
  value: initial,
  hint = "Format: YYYY-MM-DD",
  onChange
}) {
  const id = useId13(), pop = useRef5(null), grid = useRef5(null), start = initial && parse(initial) ? initial : iso(/* @__PURE__ */ new Date()), [value, setValue] = useState10(initial ?? ""), [focus, setFocus] = useState10(start), [moved, setMoved] = useState10(false);
  const f = parse(focus), year = f.getUTCFullYear(), month = f.getUTCMonth(), title = `${MONTHS[month]} ${year}`;
  useEffect3(() => {
    if (moved)
      grid.current?.querySelector(`[data-date="${focus}"]`)?.focus();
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
      /* @__PURE__ */ jsxs42(
        "div",
        {
          role: "group",
          "aria-label": label,
          className: "ul-cal",
          "data-view": iso(f).slice(0, 7),
          children: [
            /* @__PURE__ */ jsxs42("div", { className: "ul-cal-head", children: [
              /* @__PURE__ */ jsx48(
                "button",
                {
                  type: "button",
                  "aria-label": "Previous month",
                  onClick: () => shift(-1),
                  children: /* @__PURE__ */ jsx48("span", { "aria-hidden": "true", children: "\u2039" })
                }
              ),
              /* @__PURE__ */ jsx48("strong", { "aria-live": "polite", children: title }),
              /* @__PURE__ */ jsx48(
                "button",
                {
                  type: "button",
                  "aria-label": "Next month",
                  onClick: () => shift(1),
                  children: /* @__PURE__ */ jsx48("span", { "aria-hidden": "true", children: "\u203A" })
                }
              )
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
                      const step = {
                        ArrowLeft: -1,
                        ArrowRight: 1,
                        ArrowUp: -7,
                        ArrowDown: 7
                      }[e.key];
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
          ]
        }
      )
    ] })
  ] });
}

// src/components/FileUpload.tsx
import { useId as useId14, useState as useState11 } from "react";
import { jsx as jsx49, jsxs as jsxs43 } from "react/jsx-runtime";
var size = (n) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`;
function FileUpload({
  label,
  hint,
  files: initial = [],
  ...props
}) {
  const id = useId14(), [files, setFiles] = useState11(initial);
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

// src/components/StatStrip.tsx
import { jsx as jsx50, jsxs as jsxs44 } from "react/jsx-runtime";
function StatStrip({
  items
}) {
  return /* @__PURE__ */ jsx50("dl", { className: "ul-strip", children: items.map((s, i) => /* @__PURE__ */ jsxs44("div", { children: [
    /* @__PURE__ */ jsx50("dt", { children: s.label }),
    /* @__PURE__ */ jsx50("dd", { children: s.value }),
    s.detail && /* @__PURE__ */ jsx50("dd", { className: "ul-strip-detail", children: s.detail })
  ] }, i)) });
}

// src/components/ColumnChart.tsx
import { jsx as jsx51, jsxs as jsxs45 } from "react/jsx-runtime";
function ColumnChart({
  label,
  data,
  highlight,
  marker,
  variant = "bars",
  unit = ""
}) {
  if (!data.length || !data.every((d) => Number.isFinite(d.value) && d.value >= 0))
    return /* @__PURE__ */ jsx51("p", { className: "ul-muted", children: "No data" });
  const W = 600, H = 180, top = marker ? 34 : 8, max = Math.max(...data.map((d) => d.value)) || 1, step = W / data.length, on = (i) => !highlight || i >= highlight[0] && i <= highlight[1];
  const rows = 14, dot = (H - top) / rows;
  return /* @__PURE__ */ jsxs45("figure", { className: "ul-columns", "data-variant": variant, children: [
    /* @__PURE__ */ jsx51("figcaption", { children: label }),
    /* @__PURE__ */ jsxs45(
      "svg",
      {
        viewBox: `0 0 ${W} ${H}`,
        role: "img",
        "aria-label": `${label}: ${data.map((d) => `${d.label} ${d.value}${unit}`).join(", ")}`,
        children: [
          highlight && /* @__PURE__ */ jsx51(
            "rect",
            {
              className: "ul-columns-range",
              x: highlight[0] * step,
              y: top - 6,
              width: (highlight[1] - highlight[0] + 1) * step,
              height: H - top + 6,
              rx: "4"
            }
          ),
          data.map((d, i) => {
            const h = d.value / max * (H - top), x = i * step, cls = on(i) ? "ul-columns-on" : "ul-columns-off";
            if (variant === "dots") {
              const n = Math.max(1, Math.round(d.value / max * rows));
              return /* @__PURE__ */ jsx51("g", { className: cls, children: Array.from({ length: n }, (_, k) => /* @__PURE__ */ jsx51(
                "circle",
                {
                  cx: x + step / 2,
                  cy: H - dot / 2 - k * dot,
                  r: Math.min(step, dot) * 0.34
                },
                k
              )) }, i);
            }
            return /* @__PURE__ */ jsx51(
              "rect",
              {
                className: cls,
                x: x + step * 0.18,
                y: H - h,
                width: step * 0.64,
                height: Math.max(h, 2),
                rx: Math.min(3, step * 0.2)
              },
              i
            );
          }),
          marker && data[marker.index] && /* @__PURE__ */ jsxs45("g", { className: "ul-columns-marker", children: [
            /* @__PURE__ */ jsx51(
              "line",
              {
                x1: (marker.index + 0.5) * step,
                x2: (marker.index + 0.5) * step,
                y1: 24,
                y2: H
              }
            ),
            /* @__PURE__ */ jsx51(
              "rect",
              {
                x: Math.min(Math.max((marker.index + 0.5) * step - 60, 0), W - 120),
                y: "2",
                width: "120",
                height: "22",
                rx: "11"
              }
            ),
            /* @__PURE__ */ jsx51(
              "text",
              {
                x: Math.min(Math.max((marker.index + 0.5) * step, 60), W - 60),
                y: "17",
                textAnchor: "middle",
                children: marker.text
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs45("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsx51("span", { children: data[0].label }),
      /* @__PURE__ */ jsx51("span", { children: data[data.length - 1].label })
    ] })
  ] });
}

// src/components/Funnel.tsx
import { jsx as jsx52, jsxs as jsxs46 } from "react/jsx-runtime";
function Funnel({ label, stages }) {
  if (stages.length < 2) return /* @__PURE__ */ jsx52("p", { className: "ul-muted", children: "No data" });
  const W = 500, H = 160, max = Math.max(...stages.map((s) => s.value)) || 1, w = W / stages.length, half = (v) => Math.max(4, v / max * H / 2);
  return /* @__PURE__ */ jsxs46("figure", { className: "ul-funnel", children: [
    /* @__PURE__ */ jsx52("figcaption", { children: label }),
    /* @__PURE__ */ jsx52("svg", { viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true", preserveAspectRatio: "none", children: stages.map((s, i) => {
      const a = half(s.value), b = half(stages[i + 1]?.value ?? s.value * 0.85), x0 = i * w, x1 = x0 + w, c = H / 2, m = x0 + w * 0.5;
      return /* @__PURE__ */ jsx52(
        "path",
        {
          style: { fillOpacity: 1 - i / stages.length * 0.55 },
          d: `M${x0} ${c - a} C${m} ${c - a} ${m} ${c - b} ${x1} ${c - b} L${x1} ${c + b} C${m} ${c + b} ${m} ${c + a} ${x0} ${c + a}Z`
        },
        i
      );
    }) }),
    /* @__PURE__ */ jsx52("ol", { children: stages.map((s, i) => /* @__PURE__ */ jsxs46("li", { children: [
      /* @__PURE__ */ jsx52("strong", { children: s.value.toLocaleString("en-US") }),
      /* @__PURE__ */ jsx52("span", { children: s.label }),
      i > 0 && /* @__PURE__ */ jsxs46("small", { children: [
        Math.round(s.value / (stages[i - 1].value || 1) * 100),
        "% of",
        " ",
        stages[i - 1].label.toLowerCase()
      ] })
    ] }, i)) })
  ] });
}

// src/components/Gauge.tsx
import { jsx as jsx53, jsxs as jsxs47 } from "react/jsx-runtime";
function Gauge({
  label,
  value,
  max = 100,
  display,
  detail
}) {
  const share = Math.min(Math.max(value / max, 0), 1), ticks = 48, lit = Math.round(share * ticks);
  return /* @__PURE__ */ jsxs47(
    "div",
    {
      className: "ul-gauge",
      role: "meter",
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": max,
      "aria-valuenow": value,
      "aria-valuetext": display ?? `${Math.round(share * 100)}%`,
      children: [
        /* @__PURE__ */ jsx53("span", { className: "ul-gauge-label", children: label }),
        /* @__PURE__ */ jsxs47("div", { className: "ul-gauge-dial", children: [
          /* @__PURE__ */ jsx53("svg", { viewBox: "0 0 200 200", "aria-hidden": "true", children: Array.from({ length: ticks }, (_, i) => {
            const a = (-225 + 270 * i / (ticks - 1)) * Math.PI / 180;
            return /* @__PURE__ */ jsx53(
              "line",
              {
                className: i < lit ? "ul-gauge-on" : void 0,
                x1: 100 + Math.cos(a) * 72,
                y1: 100 + Math.sin(a) * 72,
                x2: 100 + Math.cos(a) * 92,
                y2: 100 + Math.sin(a) * 92
              },
              i
            );
          }) }),
          /* @__PURE__ */ jsxs47("div", { children: [
            /* @__PURE__ */ jsx53("strong", { children: display ?? `${Math.round(share * 100)}%` }),
            detail && /* @__PURE__ */ jsx53("small", { children: detail })
          ] })
        ] })
      ]
    }
  );
}

// src/components/Heatmap.tsx
import { jsx as jsx54, jsxs as jsxs48 } from "react/jsx-runtime";
function Heatmap({
  label,
  rows,
  columns,
  values,
  unit = ""
}) {
  const flat = values.flat(), max = Math.max(...flat, 1), level = (v) => v <= 0 ? 0 : Math.min(4, Math.ceil(v / max * 4));
  return /* @__PURE__ */ jsxs48("div", { className: "ul-heat", children: [
    /* @__PURE__ */ jsxs48("table", { children: [
      /* @__PURE__ */ jsx54("caption", { children: label }),
      /* @__PURE__ */ jsx54("thead", { children: /* @__PURE__ */ jsxs48("tr", { children: [
        /* @__PURE__ */ jsx54("td", {}),
        columns.map((c, j) => /* @__PURE__ */ jsx54("th", { scope: "col", children: c }, j))
      ] }) }),
      /* @__PURE__ */ jsx54("tbody", { children: rows.map((r, i) => /* @__PURE__ */ jsxs48("tr", { children: [
        /* @__PURE__ */ jsx54("th", { scope: "row", children: r }),
        columns.map((c, j) => {
          const v = values[i]?.[j] ?? 0;
          return /* @__PURE__ */ jsx54("td", { "data-level": level(v), title: `${r} ${c}: ${v}${unit}`, children: /* @__PURE__ */ jsxs48("span", { className: "ul-sr", children: [
            v,
            unit
          ] }) }, j);
        })
      ] }, i)) })
    ] }),
    /* @__PURE__ */ jsxs48("div", { className: "ul-heat-legend", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx54("span", { children: "Less" }),
      [0, 1, 2, 3, 4].map((l) => /* @__PURE__ */ jsx54("i", { "data-level": l }, l)),
      /* @__PURE__ */ jsx54("span", { children: "More" })
    ] })
  ] });
}

// src/components/Leaderboard.tsx
import { jsx as jsx55, jsxs as jsxs49 } from "react/jsx-runtime";
var initials2 = (name) => name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]).join("").toUpperCase();
function Leaderboard({
  label,
  items
}) {
  return /* @__PURE__ */ jsx55("ol", { className: "ul-board", "aria-label": label, children: items.map((item, i) => {
    const max = Math.max(...item.trend ?? [1], 1);
    return /* @__PURE__ */ jsxs49("li", { children: [
      /* @__PURE__ */ jsx55("span", { className: "ul-avatar", "aria-hidden": "true", children: initials2(item.name) }),
      /* @__PURE__ */ jsxs49("span", { children: [
        /* @__PURE__ */ jsx55("strong", { children: item.name }),
        /* @__PURE__ */ jsx55("small", { children: item.value })
      ] }),
      item.trend && /* @__PURE__ */ jsx55("svg", { viewBox: `0 0 ${item.trend.length * 6} 24`, "aria-hidden": "true", children: item.trend.map((v, k) => /* @__PURE__ */ jsx55(
        "rect",
        {
          x: k * 6 + 1,
          y: 24 - v / max * 24,
          width: "3.5",
          height: v / max * 24,
          rx: "1"
        },
        k
      )) })
    ] }, i);
  }) });
}

// src/components/LevelMeter.tsx
import { jsx as jsx56, jsxs as jsxs50 } from "react/jsx-runtime";
function LevelMeter({
  label,
  value,
  projected,
  segments = 10,
  detail
}) {
  const v = Math.min(Math.max(value, 0), 100), p = Math.min(Math.max(projected ?? v, v), 100);
  return /* @__PURE__ */ jsxs50(
    "div",
    {
      className: "ul-level",
      role: "meter",
      "aria-label": label,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": v,
      "aria-valuetext": projected ? `${v}%, ${p}% after charging` : `${v}%`,
      children: [
        /* @__PURE__ */ jsx56("span", { className: "ul-level-label", children: label }),
        /* @__PURE__ */ jsxs50("strong", { children: [
          v,
          "%"
        ] }),
        /* @__PURE__ */ jsx56("div", { className: "ul-level-bars", "aria-hidden": "true", children: Array.from({ length: segments }, (_, i) => {
          const at = (i + 1) / segments * 100;
          return /* @__PURE__ */ jsx56(
            "span",
            {
              "data-state": at <= v + 0.01 ? "on" : at <= p + 0.01 ? "next" : "off"
            },
            i
          );
        }) }),
        detail && /* @__PURE__ */ jsx56("small", { children: detail })
      ]
    }
  );
}

// src/components/Ruler.tsx
import { jsx as jsx57, jsxs as jsxs51 } from "react/jsx-runtime";
function Ruler({
  label,
  total,
  unit = "min",
  parts: parts2,
  tick = 5
}) {
  const pct = (n) => `${n / total * 100}%`;
  const marks = [];
  for (let n = 0; n <= total; n += tick) marks.push(n);
  return /* @__PURE__ */ jsxs51("figure", { className: "ul-ruler", children: [
    /* @__PURE__ */ jsx57("figcaption", { children: label }),
    /* @__PURE__ */ jsx57("ol", { children: parts2.map((p, i) => /* @__PURE__ */ jsxs51("li", { style: { left: pct(p.start), width: pct(p.end - p.start) }, children: [
      /* @__PURE__ */ jsx57("strong", { children: p.label }),
      /* @__PURE__ */ jsxs51("small", { children: [
        p.start,
        " to ",
        p.end,
        " ",
        unit
      ] })
    ] }, i)) }),
    /* @__PURE__ */ jsx57("div", { className: "ul-ruler-scale", "aria-hidden": "true", children: marks.map((n) => /* @__PURE__ */ jsx57("span", { style: { left: pct(n) }, children: n }, n)) })
  ] });
}

// src/components/Stepper.tsx
import { useId as useId15, useState as useState12 } from "react";
import { jsx as jsx58, jsxs as jsxs52 } from "react/jsx-runtime";
function Stepper({
  label,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  unit,
  onChange
}) {
  const id = useId15(), [value, set] = useState12(defaultValue);
  const update = (n) => {
    const v = Math.min(max, Math.max(min, Math.round(n / step) * step));
    set(v);
    onChange?.(v);
  };
  return /* @__PURE__ */ jsxs52("div", { className: "ul-stepper", role: "group", "aria-labelledby": id, children: [
    /* @__PURE__ */ jsx58("span", { id, children: label }),
    /* @__PURE__ */ jsxs52("div", { children: [
      /* @__PURE__ */ jsx58(
        "button",
        {
          type: "button",
          "aria-label": `Decrease ${label.toLowerCase()}`,
          disabled: value <= min,
          onClick: () => update(value - step),
          children: /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", children: "\u2212" })
        }
      ),
      /* @__PURE__ */ jsx58(
        "input",
        {
          type: "number",
          inputMode: "decimal",
          "aria-labelledby": id,
          value,
          min: Number.isFinite(min) ? min : void 0,
          max: Number.isFinite(max) ? max : void 0,
          step,
          onChange: (e) => update(Number(e.target.value))
        }
      ),
      unit && /* @__PURE__ */ jsx58("span", { className: "ul-stepper-unit", children: unit }),
      /* @__PURE__ */ jsx58(
        "button",
        {
          type: "button",
          "aria-label": `Increase ${label.toLowerCase()}`,
          disabled: value >= max,
          onClick: () => update(value + step),
          children: /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", children: "+" })
        }
      )
    ] })
  ] });
}

// src/components/PromptBox.tsx
import { useId as useId16, useState as useState13 } from "react";
import { jsx as jsx59, jsxs as jsxs53 } from "react/jsx-runtime";
function PromptBox({
  label,
  placeholder,
  options = [],
  optionsLabel = "Options",
  submit = "Send",
  onSubmit
}) {
  const id = useId16(), [text, setText] = useState13(""), [option, setOption] = useState13(options[0]);
  return /* @__PURE__ */ jsxs53(
    "form",
    {
      className: "ul-prompt",
      onSubmit: (e) => {
        e.preventDefault();
        if (text.trim()) onSubmit?.(text.trim(), option);
      },
      children: [
        /* @__PURE__ */ jsx59(
          "textarea",
          {
            "aria-label": label,
            rows: 3,
            placeholder,
            value: text,
            onChange: (e) => setText(e.target.value)
          }
        ),
        /* @__PURE__ */ jsxs53("div", { className: "ul-prompt-bar", children: [
          options.length > 0 && /* @__PURE__ */ jsxs53("fieldset", { className: "ul-chips", children: [
            /* @__PURE__ */ jsx59("legend", { className: "ul-sr", children: optionsLabel }),
            options.map((o) => /* @__PURE__ */ jsxs53("label", { children: [
              /* @__PURE__ */ jsx59(
                "input",
                {
                  type: "radio",
                  name: id + "o",
                  value: o,
                  checked: o === option,
                  onChange: () => setOption(o)
                }
              ),
              o
            ] }, o))
          ] }),
          /* @__PURE__ */ jsx59("button", { className: "ul-button", type: "submit", children: submit })
        ] })
      ]
    }
  );
}

// src/components/SearchBar.tsx
import { useId as useId17 } from "react";
import { jsx as jsx60, jsxs as jsxs54 } from "react/jsx-runtime";
function SearchBar({
  label,
  fields,
  submit = "Search",
  onSubmit
}) {
  const id = useId17();
  return /* @__PURE__ */ jsxs54(
    "form",
    {
      className: "ul-searchbar",
      role: "search",
      "aria-label": label,
      onSubmit: (e) => {
        e.preventDefault();
        onSubmit?.(
          Object.fromEntries(
            [...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v)])
          )
        );
      },
      children: [
        fields.map((f, i) => /* @__PURE__ */ jsxs54("label", { htmlFor: id + i, children: [
          /* @__PURE__ */ jsx60("span", { children: f.label }),
          /* @__PURE__ */ jsx60(
            "input",
            {
              id: id + i,
              name: f.name ?? f.label.toLowerCase(),
              placeholder: f.placeholder,
              defaultValue: f.defaultValue
            }
          )
        ] }, i)),
        /* @__PURE__ */ jsx60("button", { className: "ul-button", type: "submit", children: submit })
      ]
    }
  );
}

// src/components/Ticket.tsx
import { jsx as jsx61, jsxs as jsxs55 } from "react/jsx-runtime";
function Ticket({
  title,
  meta,
  fields,
  stub,
  code
}) {
  return /* @__PURE__ */ jsxs55("article", { className: "ul-ticket", children: [
    /* @__PURE__ */ jsxs55("div", { className: "ul-ticket-main", children: [
      meta && /* @__PURE__ */ jsx61("small", { children: meta }),
      /* @__PURE__ */ jsx61("h3", { children: title }),
      /* @__PURE__ */ jsx61("dl", { children: fields.map((f) => /* @__PURE__ */ jsxs55("div", { children: [
        /* @__PURE__ */ jsx61("dt", { children: f.label }),
        /* @__PURE__ */ jsx61("dd", { children: f.value })
      ] }, f.label)) })
    ] }),
    /* @__PURE__ */ jsxs55("div", { className: "ul-ticket-stub", children: [
      /* @__PURE__ */ jsx61("span", { children: stub }),
      /* @__PURE__ */ jsx61("strong", { children: code })
    ] })
  ] });
}

// src/components/Sticker.tsx
import { jsx as jsx62 } from "react/jsx-runtime";
function Sticker({
  children,
  variant = "label",
  tilt = -3
}) {
  return /* @__PURE__ */ jsx62(
    "span",
    {
      className: "ul-sticker",
      "data-variant": variant,
      style: { "--ul-tilt": `${tilt}deg` },
      children
    }
  );
}

// src/components/SpecList.tsx
import { jsx as jsx63, jsxs as jsxs56 } from "react/jsx-runtime";
function SpecList({
  label,
  items
}) {
  return /* @__PURE__ */ jsx63("dl", { className: "ul-specs", "aria-label": label, children: items.map((s) => /* @__PURE__ */ jsxs56("div", { children: [
    /* @__PURE__ */ jsx63("dt", { children: s.label }),
    /* @__PURE__ */ jsx63("dd", { children: s.value })
  ] }, s.label)) });
}

// src/components/CodeWindow.tsx
import { jsx as jsx64, jsxs as jsxs57 } from "react/jsx-runtime";
function CodeWindow({
  title,
  lines,
  status,
  tone = "neutral"
}) {
  return /* @__PURE__ */ jsxs57("figure", { className: "ul-window", children: [
    /* @__PURE__ */ jsxs57("div", { className: "ul-window-bar", children: [
      /* @__PURE__ */ jsx64("span", { className: "ul-window-dots", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx64("figcaption", { children: title }),
      status && /* @__PURE__ */ jsx64("span", { className: "ul-badge", "data-tone": tone, children: status })
    ] }),
    /* @__PURE__ */ jsx64("pre", { tabIndex: 0, children: /* @__PURE__ */ jsx64("code", { children: lines.map((l, i) => /* @__PURE__ */ jsxs57("span", { "data-kind": l.startsWith("$ ") ? "command" : void 0, children: [
      l,
      "\n"
    ] }, i)) }) })
  ] });
}

// src/components/Plot.tsx
import { Fragment as Fragment4, jsx as jsx65, jsxs as jsxs58 } from "react/jsx-runtime";
var number = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });
var show = (v, unit = "") => v == null ? "No data" : number.format(v) + unit;
var usable = (labels, series) => labels.length > 0 && series.length > 0 && series.every(
  (s) => s.values.length === labels.length && s.values.some((v) => v !== null) && s.values.every((v) => v === null || Number.isFinite(v))
);
function scale(values) {
  const low = Math.min(0, ...values), high = Math.max(0, ...values), raw = (high - low || 1) / 4, power = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find((m) => m * power >= raw * 0.999) * power, min = Math.floor(low / step + 1e-9) * step, count = Math.max(1, Math.ceil((high - min) / step - 1e-9)), max = min + count * step;
  return {
    ticks: Array.from(
      { length: count + 1 },
      (_, i) => +(min + i * step).toPrecision(12)
    ),
    y: (v) => 100 - (v - min) / (max - min) * 100
  };
}
function Plot({
  label,
  labels,
  series,
  unit = "",
  axis,
  dots,
  bars = [],
  table = "Show data",
  children
}) {
  const stride = Math.ceil(labels.length / 8);
  return /* @__PURE__ */ jsxs58("figure", { className: "ul-plot", children: [
    /* @__PURE__ */ jsx65("figcaption", { children: label }),
    series.length > 1 && /* @__PURE__ */ jsx65("ul", { className: "ul-legend", children: series.map((s, i) => /* @__PURE__ */ jsxs58("li", { children: [
      /* @__PURE__ */ jsx65(
        "i",
        {
          "data-series": i % 6,
          "data-shape": bars.includes(i) ? "bar" : "line"
        }
      ),
      s.name
    ] }, s.name)) }),
    /* @__PURE__ */ jsxs58("div", { className: "ul-plot-body", children: [
      /* @__PURE__ */ jsx65("div", { className: "ul-plot-y", "aria-hidden": "true", children: axis.ticks.map((t) => /* @__PURE__ */ jsx65("span", { style: { top: axis.y(t) + "%" }, children: show(t, unit) }, t)) }),
      /* @__PURE__ */ jsxs58("div", { className: "ul-plot-area", children: [
        /* @__PURE__ */ jsxs58(
          "svg",
          {
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            role: "img",
            "aria-label": `${label}. ${series.map((s) => s.name).join(", ")}, ${labels[0]} to ${labels.at(-1)}. Exact values are in the table below.`,
            children: [
              axis.ticks.map((t) => /* @__PURE__ */ jsx65(
                "path",
                {
                  className: "ul-plot-grid",
                  "data-zero": t === 0 || void 0,
                  d: `M0 ${axis.y(t)}H100`
                },
                t
              )),
              children
            ]
          }
        ),
        /* @__PURE__ */ jsx65("div", { className: "ul-plot-hits", "aria-hidden": "true", children: labels.map((l, i) => /* @__PURE__ */ jsxs58("div", { "data-edge": i >= labels.length / 2 ? "end" : "start", children: [
          dots?.map(
            (d, s) => d[i] == null ? null : /* @__PURE__ */ jsx65(
              "b",
              {
                "data-series": s % 6,
                style: { top: axis.y(d[i]) + "%" }
              },
              s
            )
          ),
          /* @__PURE__ */ jsxs58("div", { className: "ul-plot-tip", children: [
            /* @__PURE__ */ jsx65("strong", { children: l }),
            series.map((s, k) => /* @__PURE__ */ jsxs58("span", { children: [
              /* @__PURE__ */ jsx65(
                "i",
                {
                  "data-series": k % 6,
                  "data-shape": bars.includes(k) ? "bar" : "line"
                }
              ),
              s.name,
              /* @__PURE__ */ jsx65("em", { children: show(s.values[i], unit) })
            ] }, s.name))
          ] })
        ] }, i)) })
      ] }),
      /* @__PURE__ */ jsx65("div", { className: "ul-plot-x", "aria-hidden": "true", children: labels.map((l, i) => /* @__PURE__ */ jsx65("span", { children: i % stride === 0 ? l : "" }, i)) })
    ] }),
    /* @__PURE__ */ jsxs58("details", { className: "ul-plot-data", children: [
      /* @__PURE__ */ jsx65("summary", { children: table }),
      /* @__PURE__ */ jsx65("div", { className: "ul-table", role: "region", "aria-label": label, tabIndex: 0, children: /* @__PURE__ */ jsxs58("table", { children: [
        /* @__PURE__ */ jsx65("thead", { children: /* @__PURE__ */ jsxs58("tr", { children: [
          /* @__PURE__ */ jsx65("th", { scope: "col", children: "Label" }),
          series.map((s) => /* @__PURE__ */ jsx65("th", { scope: "col", children: s.name }, s.name))
        ] }) }),
        /* @__PURE__ */ jsx65("tbody", { children: labels.map((l, i) => /* @__PURE__ */ jsxs58("tr", { children: [
          /* @__PURE__ */ jsx65("th", { scope: "row", children: l }),
          series.map((s) => /* @__PURE__ */ jsx65("td", { children: show(s.values[i], unit) }, s.name))
        ] }, i)) })
      ] }) })
    ] })
  ] });
}
function Columns({
  series,
  count,
  stacked,
  axis
}) {
  const slot = 100 / count, wide = slot * 0.68, each = stacked ? wide : wide / series.length;
  return /* @__PURE__ */ jsx65(Fragment4, { children: Array.from({ length: count }, (_, i) => {
    let up = 0, down = 0;
    return series.map((s, k) => {
      const v = s.values[i];
      if (!v) return null;
      const from = stacked ? v > 0 ? up : down : 0, to = from + v;
      if (v > 0) up = to;
      else down = to;
      const top = axis.y(Math.max(from, to));
      return /* @__PURE__ */ jsx65(
        "rect",
        {
          "data-series": k % 6,
          x: i * slot + slot * 0.16 + (stacked ? 0 : k * each),
          y: top,
          width: each * (stacked || series.length === 1 ? 1 : 0.92),
          height: axis.y(Math.min(from, to)) - top
        },
        `${i}-${k}`
      );
    });
  }) });
}

// src/components/LineChart.tsx
import { jsx as jsx66, jsxs as jsxs59 } from "react/jsx-runtime";
function LineChart({
  label,
  labels,
  series,
  area = false,
  stacked = false,
  unit,
  table
}) {
  if (!usable(labels, series)) return /* @__PURE__ */ jsx66("p", { className: "ul-muted", children: "No data" });
  const totals = labels.map(() => 0), tops = series.map(
    (s) => s.values.map((v, i) => stacked ? totals[i] += v ?? 0 : v)
  ), axis = scale(tops.flat().filter((v) => v !== null)), x = (i) => (i + 0.5) / labels.length * 100;
  const runs = (points) => {
    const out = [[]];
    points.forEach(
      (v, i) => v === null ? out.push([]) : out.at(-1).push([i, v])
    );
    return out.filter((r) => r.length);
  };
  return /* @__PURE__ */ jsx66(
    Plot,
    {
      label,
      labels,
      series,
      unit,
      axis,
      dots: tops,
      table,
      children: tops.map((points, s) => /* @__PURE__ */ jsx66("g", { "data-series": s % 6, children: runs(points).map((run, r) => {
        const line = run.map(([i, v]) => `${x(i)} ${axis.y(v)}`), floor = stacked && s ? tops[s - 1] : null, base = [...run].reverse().map(([i]) => `${x(i)} ${axis.y(floor?.[i] ?? 0)}`);
        return /* @__PURE__ */ jsxs59("g", { children: [
          (area || stacked) && /* @__PURE__ */ jsx66(
            "path",
            {
              className: "ul-plot-fill",
              "data-stacked": stacked || void 0,
              d: `M${[...line, ...base].join("L")}Z`
            }
          ),
          /* @__PURE__ */ jsx66(
            "path",
            {
              className: "ul-plot-line",
              d: `M${line.join("L")}${run.length === 1 ? "h.01" : ""}`
            }
          )
        ] }, r);
      }) }, s))
    }
  );
}

// src/components/BarChart.tsx
import { jsx as jsx67 } from "react/jsx-runtime";
function BarChart({
  label,
  labels,
  series,
  stacked = false,
  unit,
  table
}) {
  if (!usable(labels, series)) return /* @__PURE__ */ jsx67("p", { className: "ul-muted", children: "No data" });
  const side = (i, sign) => series.reduce(
    (sum, s) => sum + Math.max(0, sign * (s.values[i] ?? 0)) * sign,
    0
  ), axis = scale(
    stacked ? labels.flatMap((_, i) => [side(i, 1), side(i, -1)]) : series.flatMap((s) => s.values.map((v) => v ?? 0))
  );
  return /* @__PURE__ */ jsx67(
    Plot,
    {
      label,
      labels,
      series,
      unit,
      axis,
      bars: series.map((_, i) => i),
      table,
      children: /* @__PURE__ */ jsx67(
        Columns,
        {
          series,
          count: labels.length,
          stacked,
          axis
        }
      )
    }
  );
}

// src/components/ComboChart.tsx
import { jsx as jsx68, jsxs as jsxs60 } from "react/jsx-runtime";
function ComboChart({
  label,
  labels,
  bars,
  line,
  unit,
  table
}) {
  const series = [bars, line];
  if (!usable(labels, series)) return /* @__PURE__ */ jsx68("p", { className: "ul-muted", children: "No data" });
  const axis = scale(series.flatMap((s) => s.values.map((v) => v ?? 0)));
  let pen = "M";
  const path = line.values.map((v, i) => {
    if (v === null) {
      pen = "M";
      return "";
    }
    const part = `${pen}${(i + 0.5) / labels.length * 100} ${axis.y(v)}`;
    pen = "L";
    return part;
  }).join("");
  return /* @__PURE__ */ jsxs60(
    Plot,
    {
      label,
      labels,
      series,
      unit,
      axis,
      bars: [0],
      dots: [labels.map(() => null), line.values],
      table,
      children: [
        /* @__PURE__ */ jsx68(Columns, { series: [bars], count: labels.length, stacked: true, axis }),
        /* @__PURE__ */ jsx68("g", { "data-series": "1", children: /* @__PURE__ */ jsx68("path", { className: "ul-plot-line", d: path }) })
      ]
    }
  );
}

// src/components/DonutChart.tsx
import { jsx as jsx69, jsxs as jsxs61 } from "react/jsx-runtime";
function DonutChart({
  label,
  data,
  unit = "",
  total = "Total"
}) {
  const sum = data.reduce((s, d) => s + d.value, 0);
  if (!(sum > 0) || !Number.isFinite(sum) || data.some((d) => d.value < 0))
    return /* @__PURE__ */ jsx69("p", { className: "ul-muted", children: "No data" });
  let start = 0;
  return /* @__PURE__ */ jsxs61("figure", { className: "ul-donut", children: [
    /* @__PURE__ */ jsx69("figcaption", { children: label }),
    /* @__PURE__ */ jsxs61("div", { children: [
      /* @__PURE__ */ jsxs61("div", { className: "ul-donut-dial", children: [
        /* @__PURE__ */ jsx69("svg", { viewBox: "0 0 42 42", "aria-hidden": "true", children: data.map((d, i) => {
          const share = d.value / sum * 100, gap = data.length > 1 && share > 2 ? 0.8 : 0, arc = /* @__PURE__ */ jsx69(
            "circle",
            {
              "data-series": i % 6,
              cx: "21",
              cy: "21",
              r: "15.9155",
              strokeDasharray: `${share - gap} ${100 - share + gap}`,
              strokeDashoffset: 25 - start
            },
            d.label
          );
          start += share;
          return arc;
        }) }),
        /* @__PURE__ */ jsxs61("div", { children: [
          /* @__PURE__ */ jsx69("strong", { children: show(sum, unit) }),
          /* @__PURE__ */ jsx69("small", { children: total })
        ] })
      ] }),
      /* @__PURE__ */ jsx69("ul", { children: data.map((d, i) => /* @__PURE__ */ jsxs61("li", { children: [
        /* @__PURE__ */ jsx69("i", { "data-series": i % 6, "data-shape": "bar" }),
        /* @__PURE__ */ jsx69("span", { children: d.label }),
        /* @__PURE__ */ jsx69("strong", { children: show(d.value, unit) }),
        /* @__PURE__ */ jsxs61("small", { children: [
          (d.value / sum * 100).toFixed(1),
          "%"
        ] })
      ] }, d.label)) })
    ] })
  ] });
}

// src/components/SparkLine.tsx
import { jsx as jsx70, jsxs as jsxs62 } from "react/jsx-runtime";
function SparkLine({ label, data }) {
  if (data.length < 2 || !data.every(Number.isFinite))
    return /* @__PURE__ */ jsx70("span", { className: "ul-muted", children: "No data" });
  const min = Math.min(...data), span = Math.max(...data) - min;
  const at = (v, i) => `${2 + i / (data.length - 1) * 76},${span ? 18 - (v - min) / span * 16 : 10}`;
  const [x, y] = at(data.at(-1), data.length - 1).split(",");
  return /* @__PURE__ */ jsxs62(
    "svg",
    {
      className: "ul-spark",
      viewBox: "0 0 80 20",
      role: "img",
      "aria-label": `${label}: ${data.join(", ")}`,
      children: [
        /* @__PURE__ */ jsx70("polyline", { points: data.map(at).join(" ") }),
        /* @__PURE__ */ jsx70("circle", { cx: x, cy: y, r: "2" })
      ]
    }
  );
}

// src/components/CategoryBar.tsx
import { jsx as jsx71, jsxs as jsxs63 } from "react/jsx-runtime";
function CategoryBar({
  label,
  data,
  marker,
  unit = ""
}) {
  const sum = data.reduce((s, d) => s + d.value, 0);
  if (!(sum > 0) || !Number.isFinite(sum) || data.some((d) => d.value < 0))
    return /* @__PURE__ */ jsx71("p", { className: "ul-muted", children: "No data" });
  return /* @__PURE__ */ jsxs63("figure", { className: "ul-catbar", children: [
    /* @__PURE__ */ jsx71("figcaption", { children: label }),
    marker && /* @__PURE__ */ jsx71(
      "p",
      {
        style: {
          insetInlineStart: Math.min(100, Math.max(0, marker.value / sum * 100)) + "%"
        },
        children: /* @__PURE__ */ jsxs63("span", { children: [
          marker.label,
          " ",
          show(marker.value, unit)
        ] })
      }
    ),
    /* @__PURE__ */ jsx71("div", { "aria-hidden": "true", children: data.map((d, i) => /* @__PURE__ */ jsx71(
      "span",
      {
        "data-series": i % 6,
        style: { flexGrow: d.value }
      },
      d.label
    )) }),
    /* @__PURE__ */ jsx71("ul", { className: "ul-legend", children: data.map((d, i) => /* @__PURE__ */ jsxs63("li", { children: [
      /* @__PURE__ */ jsx71("i", { "data-series": i % 6, "data-shape": "bar" }),
      d.label,
      " ",
      /* @__PURE__ */ jsx71("strong", { children: show(d.value, unit) })
    ] }, d.label)) })
  ] });
}

// src/components/ProgressCircle.tsx
import { jsx as jsx72, jsxs as jsxs64 } from "react/jsx-runtime";
function ProgressCircle({
  label,
  value,
  children
}) {
  const v = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return /* @__PURE__ */ jsxs64("div", { className: "ul-ring", children: [
    /* @__PURE__ */ jsxs64(
      "div",
      {
        role: "progressbar",
        "aria-label": label,
        "aria-valuenow": v,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        children: [
          /* @__PURE__ */ jsxs64("svg", { viewBox: "0 0 42 42", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx72("circle", { cx: "21", cy: "21", r: "15.9155" }),
            v > 0 && /* @__PURE__ */ jsx72(
              "circle",
              {
                cx: "21",
                cy: "21",
                r: "15.9155",
                strokeDasharray: `${v} 100`,
                strokeDashoffset: "25"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs64("strong", { children: [
            Math.round(v),
            "%"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs64("span", { children: [
      label,
      children && /* @__PURE__ */ jsx72("small", { children })
    ] })
  ] });
}

// src/components/Tracker.tsx
import { jsx as jsx73, jsxs as jsxs65 } from "react/jsx-runtime";
function Tracker({
  label,
  detail,
  blocks
}) {
  const words = {
    ok: "Working",
    warn: "Degraded",
    down: "Down",
    none: "No data"
  }, count = (s) => blocks.filter((b) => b.state === s).length;
  return /* @__PURE__ */ jsxs65("figure", { className: "ul-tracker", children: [
    /* @__PURE__ */ jsxs65("figcaption", { children: [
      label,
      detail && /* @__PURE__ */ jsx73("span", { children: detail })
    ] }),
    /* @__PURE__ */ jsx73(
      "div",
      {
        role: "img",
        "aria-label": `${label}: ${["ok", "warn", "down", "none"].filter(count).map((s) => `${words[s]} ${count(s)}`).join(", ")}. ${blocks.filter((b) => b.state === "warn" || b.state === "down").map((b) => `${b.label} ${words[b.state].toLowerCase()}`).join(", ")}`,
        children: blocks.map((b, i) => /* @__PURE__ */ jsx73(
          "span",
          {
            "data-state": b.state,
            title: `${b.label}: ${words[b.state]}`
          },
          i
        ))
      }
    ),
    blocks.length > 1 && /* @__PURE__ */ jsxs65("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsx73("span", { children: blocks[0].label }),
      /* @__PURE__ */ jsx73("span", { children: blocks.at(-1).label })
    ] })
  ] });
}

// src/components/DataGrid.tsx
import { useState as useState14 } from "react";
import { jsx as jsx74, jsxs as jsxs66 } from "react/jsx-runtime";
function DataGrid({
  caption,
  columns,
  rows,
  pageSize = 10,
  selectable = false,
  filter = "Filter rows",
  actions,
  onSelectionChange
}) {
  const [q, setQ] = useState14(""), [sort, setSort] = useState14({ i: -1, dir: 1 }), [page, setPage] = useState14(0), [picked, setPicked] = useState14([]);
  const words = q.trim().toLowerCase(), found = rows.filter((r) => r.cells.join(" ").toLowerCase().includes(words));
  if (sort.i >= 0) {
    const { i, dir } = sort;
    found.sort(
      (a, b) => columns[i].numeric ? dir * (Number(a.cells[i]) - Number(b.cells[i])) : dir * String(a.cells[i]).localeCompare(String(b.cells[i]), "en", {
        numeric: true
      })
    );
  }
  const pages = Math.max(1, Math.ceil(found.length / pageSize)), at = Math.min(page, pages - 1), visible = new Set(
    found.slice(at * pageSize, (at + 1) * pageSize).map((r) => r.id)
  ), order = [...found, ...rows.filter((r) => !found.includes(r))], chosen = picked.filter((id) => rows.some((r) => r.id === id)), all = visible.size > 0 && [...visible].every((id) => chosen.includes(id));
  const pick = (ids) => {
    setPicked(ids);
    onSelectionChange?.(ids);
  };
  return /* @__PURE__ */ jsxs66(
    "section",
    {
      className: "ul-grid-table",
      "aria-label": caption,
      "data-page-size": pageSize,
      children: [
        /* @__PURE__ */ jsxs66("div", { className: "ul-grid-bar", children: [
          /* @__PURE__ */ jsxs66("label", { className: "ul-field", children: [
            /* @__PURE__ */ jsx74("span", { className: "ul-sr", children: filter }),
            /* @__PURE__ */ jsx74(
              "input",
              {
                type: "search",
                placeholder: filter,
                value: q,
                onChange: (e) => {
                  setQ(e.target.value);
                  setPage(0);
                }
              }
            )
          ] }),
          selectable && /* @__PURE__ */ jsxs66("div", { className: "ul-grid-actions", hidden: !chosen.length, children: [
            /* @__PURE__ */ jsxs66("span", { role: "status", children: [
              chosen.length,
              " selected"
            ] }),
            actions
          ] })
        ] }),
        /* @__PURE__ */ jsxs66(
          "div",
          {
            className: "ul-table",
            role: "region",
            "aria-label": `${caption} rows`,
            tabIndex: 0,
            children: [
              /* @__PURE__ */ jsxs66("table", { children: [
                /* @__PURE__ */ jsx74("caption", { children: caption }),
                /* @__PURE__ */ jsx74("thead", { children: /* @__PURE__ */ jsxs66("tr", { children: [
                  selectable && /* @__PURE__ */ jsx74("th", { scope: "col", children: /* @__PURE__ */ jsx74("span", { className: "ul-check", children: /* @__PURE__ */ jsx74(
                    "input",
                    {
                      type: "checkbox",
                      "aria-label": "Select all rows on this page",
                      checked: all,
                      onChange: () => pick(
                        all ? chosen.filter((id) => !visible.has(id)) : [.../* @__PURE__ */ new Set([...chosen, ...visible])]
                      )
                    }
                  ) }) }),
                  columns.map((c, i) => {
                    const on = sort.i === i;
                    return /* @__PURE__ */ jsx74(
                      "th",
                      {
                        scope: "col",
                        "data-numeric": c.numeric || void 0,
                        "aria-sort": on ? sort.dir === 1 ? "ascending" : "descending" : "none",
                        children: /* @__PURE__ */ jsxs66(
                          "button",
                          {
                            type: "button",
                            "data-ul-grid-sort": "",
                            onClick: () => setSort({ i, dir: on ? -sort.dir : 1 }),
                            children: [
                              c.title,
                              " ",
                              /* @__PURE__ */ jsx74("span", { "aria-hidden": "true", children: on ? sort.dir === 1 ? "\u2191" : "\u2193" : "\u2195" })
                            ]
                          }
                        )
                      },
                      c.title
                    );
                  })
                ] }) }),
                /* @__PURE__ */ jsx74("tbody", { children: order.map((r) => /* @__PURE__ */ jsxs66(
                  "tr",
                  {
                    "data-id": r.id,
                    hidden: !visible.has(r.id),
                    "data-selected": chosen.includes(r.id) || void 0,
                    children: [
                      selectable && /* @__PURE__ */ jsx74("td", { children: /* @__PURE__ */ jsx74("span", { className: "ul-check", children: /* @__PURE__ */ jsx74(
                        "input",
                        {
                          type: "checkbox",
                          "aria-label": `Select ${r.cells[0]}`,
                          checked: chosen.includes(r.id),
                          onChange: () => pick(
                            chosen.includes(r.id) ? chosen.filter((x) => x !== r.id) : [...chosen, r.id]
                          )
                        }
                      ) }) }),
                      r.cells.map((v, i) => /* @__PURE__ */ jsx74("td", { "data-numeric": columns[i]?.numeric || void 0, children: v }, i))
                    ]
                  },
                  r.id
                )) })
              ] }),
              /* @__PURE__ */ jsxs66("p", { className: "ul-grid-none", hidden: found.length > 0, children: [
                "No rows match. Clear the filter to see all ",
                rows.length,
                "."
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxs66("div", { className: "ul-row", children: [
          /* @__PURE__ */ jsxs66("span", { role: "status", className: "ul-muted", children: [
            found.length,
            " rows, page ",
            at + 1,
            " of ",
            pages
          ] }),
          /* @__PURE__ */ jsxs66("div", { className: "ul-group", role: "group", "aria-label": "Pages", children: [
            /* @__PURE__ */ jsx74(
              "button",
              {
                type: "button",
                className: "ul-button",
                "data-variant": "secondary",
                disabled: at === 0,
                onClick: () => setPage(at - 1),
                children: "Previous"
              }
            ),
            /* @__PURE__ */ jsx74(
              "button",
              {
                type: "button",
                className: "ul-button",
                "data-variant": "secondary",
                disabled: at >= pages - 1,
                onClick: () => setPage(at + 1),
                children: "Next"
              }
            )
          ] })
        ] })
      ]
    }
  );
}

// src/components/ButtonGroup.tsx
import { jsx as jsx75 } from "react/jsx-runtime";
function ButtonGroup({ label, children }) {
  return /* @__PURE__ */ jsx75("div", { className: "ul-group", role: "group", "aria-label": label, children });
}

// src/components/Toggle.tsx
import { useState as useState15 } from "react";
import { jsx as jsx76 } from "react/jsx-runtime";
function Toggle({
  children,
  label,
  defaultPressed = false,
  onChange
}) {
  const [on, set] = useState15(defaultPressed);
  return /* @__PURE__ */ jsx76(
    "button",
    {
      type: "button",
      className: "ul-toggle",
      "aria-pressed": on,
      "aria-label": label,
      onClick: () => {
        set(!on);
        onChange?.(!on);
      },
      children
    }
  );
}

// src/components/ToggleGroup.tsx
import { useState as useState16 } from "react";
import { jsx as jsx77 } from "react/jsx-runtime";
function ToggleGroup({
  label,
  options,
  defaultValue = [],
  onChange
}) {
  const [on, set] = useState16(defaultValue);
  return /* @__PURE__ */ jsx77("div", { className: "ul-group", role: "group", "aria-label": label, children: options.map(({ value, icon }) => /* @__PURE__ */ jsx77(
    "button",
    {
      type: "button",
      className: "ul-toggle",
      "aria-pressed": on.includes(value),
      "aria-label": icon ? value : void 0,
      onClick: () => {
        const next = on.includes(value) ? on.filter((v) => v !== value) : [...on, value];
        set(next);
        onChange?.(next);
      },
      children: icon ?? value
    },
    value
  )) });
}

// src/components/Toolbar.tsx
import { useEffect as useEffect5, useRef as useRef7 } from "react";

// src/components/focus.ts
import { useEffect as useEffect4, useRef as useRef6 } from "react";
function rove(e, selector, axis) {
  const all = [...e.currentTarget.querySelectorAll(selector)], i = all.indexOf(document.activeElement), [back, forward] = axis === "x" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
  let to;
  if (e.key === forward) to = all[(i + 1) % all.length];
  else if (e.key === back) to = all.at(i < 1 ? -1 : i - 1);
  else if (e.key === "Home") to = all[0];
  else if (e.key === "End") to = all.at(-1);
  else if (axis === "y" && /^\S$/.test(e.key) && !e.ctrlKey && !e.metaKey)
    to = [...all.slice(i + 1), ...all.slice(0, i + 1)].find(
      (x) => x.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase())
    );
  if (!to) return;
  e.preventDefault();
  e.stopPropagation();
  to.focus();
}
function useDismiss() {
  const ref = useRef6(null);
  useEffect4(() => {
    const open = () => {
      const el = ref.current;
      if (!el) return [];
      return [el, ...el.querySelectorAll("details")].filter(
        (d) => d instanceof HTMLDetailsElement && d.open
      );
    };
    const click = (e) => {
      for (const d of open()) {
        const area = d.matches(".ul-nav-small") ? ref.current : d;
        if (area && !e.composedPath().includes(area)) d.open = false;
      }
    };
    const key = (e) => {
      if (e.key !== "Escape") return;
      for (const d of open()) {
        const inside = d.contains(document.activeElement);
        d.open = false;
        if (inside) d.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", key);
    };
  }, []);
  return ref;
}

// src/components/Toolbar.tsx
import { jsx as jsx78 } from "react/jsx-runtime";
var parts = "button:not(:disabled), a[href], select, summary";
function Toolbar({ label, children }) {
  const ref = useRef7(null);
  const settle = (current) => {
    const all = [
      ...ref.current?.querySelectorAll(parts) ?? []
    ].filter((x) => !x.closest("[role=menu]"));
    const stop = all.find((x) => x === current) ?? all.find((x) => x.tabIndex === 0) ?? all[0];
    for (const x of all) x.tabIndex = x === stop ? 0 : -1;
  };
  useEffect5(() => settle());
  return /* @__PURE__ */ jsx78(
    "div",
    {
      className: "ul-toolbar",
      role: "toolbar",
      "aria-label": label,
      ref,
      onFocus: (e) => settle(e.target),
      onKeyDown: (e) => {
        if (!e.target.closest("select, input, [role=menu]"))
          rove(e, parts, "x");
      },
      children
    }
  );
}

// src/components/CheckboxGroup.tsx
import { useEffect as useEffect6, useId as useId18, useRef as useRef8, useState as useState17 } from "react";
import { jsx as jsx79, jsxs as jsxs67 } from "react/jsx-runtime";
function CheckboxGroup({
  label,
  hint,
  options,
  name,
  all,
  defaultValue = [],
  onChange
}) {
  const id = useId18(), box = useRef8(null), [on, set] = useState17(defaultValue);
  const some = on.length > 0 && on.length < options.length;
  useEffect6(() => {
    if (box.current) box.current.indeterminate = some;
  }, [some]);
  const change = (next) => {
    set(next);
    onChange?.(next);
  };
  return /* @__PURE__ */ jsxs67("fieldset", { className: "ul-checks", "aria-describedby": hint ? id : void 0, children: [
    /* @__PURE__ */ jsx79("legend", { children: label }),
    hint && /* @__PURE__ */ jsx79("small", { id, children: hint }),
    all && /* @__PURE__ */ jsxs67("label", { className: "ul-check", children: [
      /* @__PURE__ */ jsx79(
        "input",
        {
          ref: box,
          type: "checkbox",
          "data-ul-all": some ? "mixed" : "",
          checked: on.length === options.length,
          onChange: () => change(on.length === options.length ? [] : options)
        }
      ),
      all
    ] }),
    /* @__PURE__ */ jsx79("div", { "data-nested": all ? "" : void 0, children: options.map((o) => /* @__PURE__ */ jsxs67("label", { className: "ul-check", children: [
      /* @__PURE__ */ jsx79(
        "input",
        {
          type: "checkbox",
          name,
          value: o,
          checked: on.includes(o),
          onChange: () => change(
            options.filter(
              (x) => x === o ? !on.includes(o) : on.includes(x)
            )
          )
        }
      ),
      o
    ] }, o)) })
  ] });
}

// src/components/RadioCards.tsx
import { useId as useId19 } from "react";
import { jsx as jsx80, jsxs as jsxs68 } from "react/jsx-runtime";
function RadioCards({
  label,
  options,
  name,
  defaultValue,
  onChange
}) {
  const id = useId19();
  return /* @__PURE__ */ jsxs68("fieldset", { className: "ul-radio ul-radio-cards", children: [
    /* @__PURE__ */ jsx80("legend", { children: label }),
    /* @__PURE__ */ jsx80("div", { children: options.map((o, i) => /* @__PURE__ */ jsxs68("label", { children: [
      /* @__PURE__ */ jsx80(
        "input",
        {
          type: "radio",
          name: name || id,
          value: o.value,
          disabled: o.disabled,
          defaultChecked: o.value === defaultValue,
          "aria-describedby": o.description ? id + i : void 0,
          onChange: () => onChange?.(o.value)
        }
      ),
      /* @__PURE__ */ jsxs68("span", { children: [
        /* @__PURE__ */ jsx80("strong", { children: o.value }),
        o.description && /* @__PURE__ */ jsx80("small", { id: id + i, children: o.description })
      ] }),
      o.meta && /* @__PURE__ */ jsx80("span", { children: o.meta })
    ] }, o.value)) })
  ] });
}

// src/components/InputGroup.tsx
import {
  useId as useId20
} from "react";
import { jsx as jsx81, jsxs as jsxs69 } from "react/jsx-runtime";
function InputGroup({
  label,
  hint,
  error,
  before,
  after,
  ...props
}) {
  const own = useId20(), id = props.id ?? own;
  return /* @__PURE__ */ jsxs69("div", { className: "ul-field", children: [
    /* @__PURE__ */ jsx81("label", { htmlFor: id, children: label }),
    /* @__PURE__ */ jsxs69("div", { className: "ul-input-group", children: [
      before && /* @__PURE__ */ jsx81("span", { children: before }),
      /* @__PURE__ */ jsx81(
        "input",
        {
          ...props,
          id,
          "aria-invalid": error ? true : props["aria-invalid"],
          "aria-describedby": [props["aria-describedby"], (error || hint) && own + "h"].filter(Boolean).join(" ") || void 0
        }
      ),
      after && /* @__PURE__ */ jsx81("span", { children: after })
    ] }),
    (error || hint) && /* @__PURE__ */ jsx81("small", { id: own + "h", role: error ? "alert" : void 0, children: error || hint })
  ] });
}

// src/components/OtpField.tsx
import { useId as useId21, useState as useState18 } from "react";
import { jsx as jsx82, jsxs as jsxs70 } from "react/jsx-runtime";
function OtpField({
  label,
  length = 6,
  hint,
  error,
  name,
  defaultValue = "",
  onComplete
}) {
  const id = useId21(), clean = (s) => s.replace(/\D/g, "").slice(0, length), [code, set] = useState18(clean(defaultValue));
  return /* @__PURE__ */ jsxs70("label", { className: "ul-field ul-otp", children: [
    label,
    /* @__PURE__ */ jsxs70("span", { children: [
      /* @__PURE__ */ jsx82(
        "input",
        {
          name,
          value: code,
          inputMode: "numeric",
          autoComplete: "one-time-code",
          "data-length": length,
          "aria-invalid": error ? true : void 0,
          "aria-describedby": error || hint ? id : void 0,
          onChange: (e) => {
            const next = clean(e.target.value);
            set(next);
            if (next.length === length && next !== code) onComplete?.(next);
          }
        }
      ),
      Array.from({ length }, (_, i) => /* @__PURE__ */ jsx82(
        "b",
        {
          "aria-hidden": "true",
          "data-next": i === Math.min(code.length, length - 1) || void 0,
          children: code[i] ?? ""
        },
        i
      ))
    ] }),
    (error || hint) && /* @__PURE__ */ jsx82("small", { id, role: error ? "alert" : void 0, children: error || hint })
  ] });
}

// src/components/PasswordField.tsx
import { useState as useState19 } from "react";
import { jsx as jsx83 } from "react/jsx-runtime";
function PasswordField({
  label,
  hint,
  error,
  show: show2 = "Show",
  hide = "Hide",
  ...props
}) {
  const [open, set] = useState19(false);
  return /* @__PURE__ */ jsx83(
    InputGroup,
    {
      autoComplete: "current-password",
      autoCapitalize: "none",
      spellCheck: false,
      ...props,
      type: open ? "text" : "password",
      label,
      hint,
      error,
      after: /* @__PURE__ */ jsx83(
        "button",
        {
          type: "button",
          "data-ul-reveal": `${show2}|${hide}`,
          "aria-label": `${open ? hide : show2} ${label.toLowerCase()}`,
          onClick: () => set(!open),
          children: open ? hide : show2
        }
      )
    }
  );
}

// src/components/MultiSelect.tsx
import { useId as useId22, useState as useState20 } from "react";
import { jsx as jsx84, jsxs as jsxs71 } from "react/jsx-runtime";
function MultiSelect({
  label,
  options,
  name,
  placeholder = "Choose",
  filter = "Filter options",
  defaultValue = [],
  onChange
}) {
  const id = useId22(), ref = useDismiss(), [on, set] = useState20(defaultValue), [q, setQ] = useState20("");
  const change = (v) => {
    const next = options.filter(
      (o) => o === v ? !on.includes(o) : on.includes(o)
    );
    set(next);
    onChange?.(next);
  };
  const match = (o) => o.toLowerCase().includes(q.trim().toLowerCase());
  return /* @__PURE__ */ jsxs71("div", { className: "ul-multi", children: [
    /* @__PURE__ */ jsx84("span", { id, children: label }),
    /* @__PURE__ */ jsxs71("details", { className: "ul-popover", "data-ul-dismiss": "", ref, children: [
      /* @__PURE__ */ jsx84("summary", { "aria-labelledby": `${id} ${id}c`, children: /* @__PURE__ */ jsx84("span", { id: id + "c", "data-placeholder": placeholder, children: on.length ? `${on.length} selected` : placeholder }) }),
      /* @__PURE__ */ jsxs71("div", { role: "group", "aria-labelledby": id, children: [
        /* @__PURE__ */ jsxs71("label", { className: "ul-field", children: [
          /* @__PURE__ */ jsx84("span", { className: "ul-sr", children: filter }),
          /* @__PURE__ */ jsx84(
            "input",
            {
              type: "search",
              placeholder: filter,
              value: q,
              onChange: (e) => setQ(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxs71("div", { className: "ul-multi-list", children: [
          options.map((o) => /* @__PURE__ */ jsxs71("label", { className: "ul-check", hidden: !match(o), children: [
            /* @__PURE__ */ jsx84(
              "input",
              {
                type: "checkbox",
                name,
                value: o,
                checked: on.includes(o),
                onChange: () => change(o)
              }
            ),
            o
          ] }, o)),
          /* @__PURE__ */ jsx84("p", { role: "status", hidden: options.some(match), children: "No matching options" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx84("ul", { "aria-label": `Selected: ${label}`, children: on.map((o) => /* @__PURE__ */ jsxs71("li", { children: [
      o,
      /* @__PURE__ */ jsx84(
        "button",
        {
          type: "button",
          "aria-label": `Remove ${o}`,
          "data-value": o,
          onClick: () => change(o),
          children: /* @__PURE__ */ jsx84("span", { "aria-hidden": "true", children: "\xD7" })
        }
      )
    ] }, o)) })
  ] });
}

// src/components/DateRangePicker.tsx
import { useEffect as useEffect7, useId as useId23, useRef as useRef9, useState as useState21 } from "react";
import { jsx as jsx85, jsxs as jsxs72 } from "react/jsx-runtime";
function DateRangePicker({
  label,
  start: from = "",
  end: to = "",
  startLabel = "Start",
  endLabel = "End",
  hint = "Format: YYYY-MM-DD",
  onChange
}) {
  const id = useId23(), pop = useDismiss(), grid = useRef9(null), [range, setRange] = useState21([from, to]), [focus, setFocus] = useState21(parse(from) ? from : iso(/* @__PURE__ */ new Date())), [moved, setMoved] = useState21(false);
  const [start, end] = range, f = parse(focus), year = f.getUTCFullYear(), month = f.getUTCMonth(), title = `${MONTHS[month]} ${year}`, wrong = !!parse(start) && !!parse(end) && end < start;
  useEffect7(() => {
    if (moved)
      grid.current?.querySelector(`[data-date="${focus}"]`)?.focus();
  }, [focus, moved]);
  const update = (a, b) => {
    setRange([a, b]);
    if (parse(a) && parse(b) && a <= b) onChange?.(a, b);
  };
  const choose = (d) => {
    setFocus(d);
    if (!parse(start) || parse(end)) return update(d, "");
    if (d < start) update(d, start);
    else update(start, d);
    if (pop.current) pop.current.open = false;
    pop.current?.querySelector("summary")?.focus();
  };
  const shift = (n) => {
    setMoved(false);
    setFocus(iso(new Date(Date.UTC(year, month + n, 1))));
  };
  const field = (i, text) => /* @__PURE__ */ jsxs72("label", { className: "ul-field", children: [
    text,
    /* @__PURE__ */ jsx85(
      "input",
      {
        value: range[i],
        inputMode: "numeric",
        placeholder: "YYYY-MM-DD",
        "aria-describedby": id + "h",
        "aria-invalid": wrong || void 0,
        onChange: (e) => {
          const v = e.target.value;
          if (parse(v)) setFocus(v);
          if (i) update(start, v);
          else update(v, end);
        }
      }
    )
  ] });
  return /* @__PURE__ */ jsxs72("fieldset", { className: "ul-date ul-range", children: [
    /* @__PURE__ */ jsx85("legend", { children: label }),
    field(0, startLabel),
    field(1, endLabel),
    /* @__PURE__ */ jsxs72("details", { className: "ul-popover", "data-ul-dismiss": "", ref: pop, children: [
      /* @__PURE__ */ jsx85("summary", { "aria-label": `Choose ${label.toLowerCase()}`, children: "Calendar" }),
      /* @__PURE__ */ jsxs72(
        "div",
        {
          role: "group",
          "aria-label": label,
          className: "ul-cal",
          "data-view": focus.slice(0, 7),
          children: [
            /* @__PURE__ */ jsxs72("div", { className: "ul-cal-head", children: [
              /* @__PURE__ */ jsx85(
                "button",
                {
                  type: "button",
                  "aria-label": "Previous month",
                  onClick: () => shift(-1),
                  children: /* @__PURE__ */ jsx85("span", { "aria-hidden": "true", children: "\u2039" })
                }
              ),
              /* @__PURE__ */ jsx85("strong", { "aria-live": "polite", children: title }),
              /* @__PURE__ */ jsx85(
                "button",
                {
                  type: "button",
                  "aria-label": "Next month",
                  onClick: () => shift(1),
                  children: /* @__PURE__ */ jsx85("span", { "aria-hidden": "true", children: "\u203A" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs72("table", { role: "grid", "aria-label": title, ref: grid, children: [
              /* @__PURE__ */ jsx85("thead", { children: /* @__PURE__ */ jsx85("tr", { children: DAYS.map((d) => /* @__PURE__ */ jsx85("th", { scope: "col", abbr: d, children: d.slice(0, 2) }, d)) }) }),
              /* @__PURE__ */ jsx85("tbody", { children: weeks(year, month).map((w, i) => /* @__PURE__ */ jsx85("tr", { children: w.map((d, j) => /* @__PURE__ */ jsx85(
                "td",
                {
                  "data-between": d && start && end && d > start && d < end || void 0,
                  children: d && /* @__PURE__ */ jsx85(
                    "button",
                    {
                      type: "button",
                      "data-date": d,
                      tabIndex: d === focus ? 0 : -1,
                      "aria-pressed": d === start || d === end,
                      "aria-label": `${+d.slice(8)} ${title}`,
                      onClick: () => choose(d),
                      onKeyDown: (e) => {
                        const step = {
                          ArrowLeft: -1,
                          ArrowRight: 1,
                          ArrowUp: -7,
                          ArrowDown: 7
                        }[e.key];
                        if (!step) return;
                        e.preventDefault();
                        setMoved(true);
                        setFocus(add(d, step));
                      },
                      children: +d.slice(8)
                    }
                  )
                },
                j
              )) }, i)) })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx85("small", { id: id + "h", role: wrong ? "alert" : void 0, children: wrong ? "The end date is before the start date" : hint })
  ] });
}

// src/components/ThemeSwitcher.tsx
import { useEffect as useEffect8, useId as useId24, useRef as useRef10, useState as useState22 } from "react";
import { jsx as jsx86, jsxs as jsxs73 } from "react/jsx-runtime";
function ThemeSwitcher({
  label = "Theme",
  options = ["Light", "Dark", "System"],
  defaultValue = "system",
  storageKey,
  onChange
}) {
  const id = useId24(), ref = useRef10(null), [mode, set] = useState22(defaultValue);
  useEffect8(() => {
    try {
      const saved = storageKey && localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark" || saved === "system")
        set(saved);
    } catch {
    }
  }, [storageKey]);
  useEffect8(() => {
    const query = matchMedia("(prefers-color-scheme: dark)"), paint = () => {
      const kit = ref.current?.closest(".ul-kit");
      if (kit)
        kit.dataset.theme = mode === "system" ? query.matches ? "dark" : "light" : mode;
    };
    paint();
    query.addEventListener("change", paint);
    return () => query.removeEventListener("change", paint);
  }, [mode]);
  return /* @__PURE__ */ jsxs73("fieldset", { className: "ul-segmented", "data-ul-themes": "", ref, children: [
    /* @__PURE__ */ jsx86("legend", { children: label }),
    /* @__PURE__ */ jsx86("div", { children: ["light", "dark", "system"].map((m, i) => /* @__PURE__ */ jsxs73("label", { children: [
      /* @__PURE__ */ jsx86(
        "input",
        {
          type: "radio",
          name: id,
          value: m,
          checked: m === mode,
          onChange: () => {
            set(m);
            try {
              if (storageKey) localStorage.setItem(storageKey, m);
            } catch {
            }
            onChange?.(m);
          }
        }
      ),
      options[i]
    ] }, m)) })
  ] });
}

// src/components/MenuList.tsx
import { Fragment as Fragment5, jsx as jsx87, jsxs as jsxs74 } from "react/jsx-runtime";
function MenuList({
  label,
  items,
  onDone
}) {
  return /* @__PURE__ */ jsx87(
    "div",
    {
      role: "menu",
      "aria-label": label,
      className: "ul-actions",
      onKeyDown: (e) => rove(e, '[role^="menuitem"]:not([aria-disabled="true"])', "y"),
      children: items.map((item, i) => {
        if (item === "-") return /* @__PURE__ */ jsx87("hr", {}, i);
        const body = /* @__PURE__ */ jsxs74(Fragment5, { children: [
          /* @__PURE__ */ jsx87("span", { children: item.label }),
          item.shortcut && /* @__PURE__ */ jsx87("kbd", { children: item.shortcut })
        ] }), shared = { tabIndex: -1, "data-danger": item.danger || void 0 };
        if (item.href)
          return /* @__PURE__ */ jsx87(
            "a",
            {
              role: "menuitem",
              href: item.href,
              ...shared,
              onClick: onDone,
              children: body
            },
            i
          );
        return /* @__PURE__ */ jsx87(
          "button",
          {
            type: "button",
            role: item.checked === void 0 ? "menuitem" : "menuitemcheckbox",
            "aria-checked": item.checked,
            "aria-disabled": item.disabled || void 0,
            ...shared,
            onClick: () => {
              if (item.disabled) return;
              onDone();
              item.onSelect?.();
            },
            children: body
          },
          i
        );
      })
    }
  );
}

// src/components/ActionMenu.tsx
import { jsx as jsx88, jsxs as jsxs75 } from "react/jsx-runtime";
function ActionMenu({
  label,
  items,
  align = "start"
}) {
  const ref = useDismiss();
  return /* @__PURE__ */ jsxs75(
    "details",
    {
      className: "ul-menu ul-action-menu",
      "data-ul-dismiss": "",
      "data-align": align,
      ref,
      onToggle: (e) => {
        if (e.currentTarget.open)
          e.currentTarget.querySelector('[role^="menuitem"]')?.focus();
      },
      children: [
        /* @__PURE__ */ jsx88("summary", { "aria-haspopup": "menu", children: label }),
        /* @__PURE__ */ jsx88(
          MenuList,
          {
            label,
            items,
            onDone: () => {
              if (!ref.current) return;
              ref.current.open = false;
              ref.current.querySelector("summary")?.focus();
            }
          }
        )
      ]
    }
  );
}

// src/components/ContextMenu.tsx
import { useEffect as useEffect9, useRef as useRef11, useState as useState23 } from "react";
import { jsx as jsx89, jsxs as jsxs76 } from "react/jsx-runtime";
function ContextMenu({
  label,
  items,
  children
}) {
  const ref = useRef11(null), [at, set] = useState23(null);
  const close = () => {
    set(null);
    ref.current?.focus();
  };
  useEffect9(() => {
    if (!at) return;
    const menu = ref.current?.querySelector("[role=menu]");
    menu?.querySelector('[role^="menuitem"]')?.focus();
    const out = (e) => {
      if (!menu?.contains(e.target)) set(null);
    };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, [at]);
  return /* @__PURE__ */ jsxs76(
    "div",
    {
      className: "ul-context",
      role: "group",
      "aria-label": label,
      tabIndex: 0,
      ref,
      onContextMenu: (e) => {
        e.preventDefault();
        const box = e.currentTarget.getBoundingClientRect(), inside = (v, size2, menu) => Math.max(0, Math.min(v, size2 - menu));
        set({
          x: e.button === 2 ? inside(e.clientX - box.left, box.width, 224) : 16,
          y: e.button === 2 ? Math.max(0, e.clientY - box.top) : 16
        });
      },
      onKeyDown: (e) => {
        if (e.key === "Escape" && at) close();
      },
      children: [
        children,
        /* @__PURE__ */ jsx89(
          "div",
          {
            className: "ul-context-at",
            hidden: !at,
            style: at ? { left: at.x, top: at.y } : void 0,
            children: /* @__PURE__ */ jsx89(MenuList, { label, items, onDone: close })
          }
        )
      ]
    }
  );
}

// src/components/Menubar.tsx
import { jsx as jsx90, jsxs as jsxs77 } from "react/jsx-runtime";
function Menubar({
  label,
  menus
}) {
  const ref = useDismiss();
  return /* @__PURE__ */ jsx90(
    "div",
    {
      className: "ul-menubar",
      role: "menubar",
      "aria-label": label,
      "data-ul-dismiss": "",
      ref,
      onKeyDown: (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        const all = [...e.currentTarget.querySelectorAll("details")], i = all.findIndex((d) => d.contains(document.activeElement)), next = all[(i + step + all.length) % all.length], open = all[i]?.open;
        e.preventDefault();
        if (open) all[i].open = false;
        next.querySelector("summary")?.focus();
        if (open) next.open = true;
      },
      children: menus.map((m, i) => /* @__PURE__ */ jsxs77(
        "details",
        {
          className: "ul-action-menu",
          onToggle: (e) => {
            const d = e.currentTarget;
            if (!d.open) return;
            for (const other of ref.current?.querySelectorAll("details") ?? [])
              if (other !== d) other.open = false;
            d.querySelector(
              '[role^="menuitem"][tabindex="-1"]:not(summary)'
            )?.focus();
          },
          children: [
            /* @__PURE__ */ jsx90("summary", { role: "menuitem", "aria-haspopup": "menu", tabIndex: i ? -1 : 0, children: m.title }),
            /* @__PURE__ */ jsx90(
              MenuList,
              {
                label: m.title,
                items: m.items,
                onDone: () => {
                  const d = ref.current?.querySelectorAll("details")[i];
                  if (!d) return;
                  d.open = false;
                  d.querySelector("summary")?.focus();
                }
              }
            )
          ]
        },
        m.title
      ))
    }
  );
}

// src/components/NavigationMenu.tsx
import { jsx as jsx91, jsxs as jsxs78 } from "react/jsx-runtime";
function NavigationMenu({
  brand,
  label = "Main",
  items,
  children
}) {
  const ref = useDismiss();
  return /* @__PURE__ */ jsxs78("header", { className: "ul-nav", ref, "data-ul-dismiss": "", children: [
    /* @__PURE__ */ jsx91("strong", { children: brand }),
    /* @__PURE__ */ jsx91("details", { className: "ul-nav-small", children: /* @__PURE__ */ jsx91("summary", { children: "Menu" }) }),
    /* @__PURE__ */ jsxs78("nav", { "aria-label": label, children: [
      /* @__PURE__ */ jsx91("ul", { children: items.map((item) => /* @__PURE__ */ jsx91("li", { children: item.links ? /* @__PURE__ */ jsxs78(
        "details",
        {
          onToggle: (e) => {
            const d = e.currentTarget;
            if (d.open) {
              for (const o of ref.current?.querySelectorAll(
                "li > details"
              ) ?? [])
                if (o !== d) o.open = false;
            }
          },
          children: [
            /* @__PURE__ */ jsx91("summary", { children: item.title }),
            /* @__PURE__ */ jsx91("ul", { children: item.links.map((l) => /* @__PURE__ */ jsx91("li", { children: /* @__PURE__ */ jsxs78("a", { href: l.href, children: [
              /* @__PURE__ */ jsx91("strong", { children: l.title }),
              l.description && /* @__PURE__ */ jsx91("small", { children: l.description })
            ] }) }, l.href)) })
          ]
        }
      ) : /* @__PURE__ */ jsx91(
        "a",
        {
          href: item.href,
          "aria-current": item.current ? "page" : void 0,
          children: item.title
        }
      ) }, item.title)) }),
      children && /* @__PURE__ */ jsx91("div", { children })
    ] })
  ] });
}

// src/components/HoverCard.tsx
import { useState as useState24 } from "react";
import { jsx as jsx92, jsxs as jsxs79 } from "react/jsx-runtime";
function HoverCard({
  href,
  text,
  align = "start",
  children
}) {
  const [hidden, hide] = useState24(false);
  return /* @__PURE__ */ jsxs79(
    "span",
    {
      className: "ul-hover",
      "data-align": align,
      "data-dismissed": hidden || void 0,
      onKeyDown: (e) => e.key === "Escape" && hide(true),
      onMouseLeave: () => hide(false),
      onBlur: () => hide(false),
      children: [
        /* @__PURE__ */ jsx92("a", { href, children: text }),
        /* @__PURE__ */ jsx92("span", { className: "ul-hover-card", children })
      ]
    }
  );
}

// src/components/AlertDialog.tsx
import { useId as useId25, useRef as useRef12 } from "react";
import { Fragment as Fragment6, jsx as jsx93, jsxs as jsxs80 } from "react/jsx-runtime";
function AlertDialog({
  trigger,
  title,
  children,
  confirm,
  cancel = "Cancel",
  danger = true,
  onConfirm
}) {
  const ref = useRef12(null), id = useId25();
  return /* @__PURE__ */ jsxs80(Fragment6, { children: [
    /* @__PURE__ */ jsx93(Button, { variant: "secondary", onClick: () => ref.current?.showModal(), children: trigger }),
    /* @__PURE__ */ jsxs80(
      "dialog",
      {
        className: "ul-modal",
        role: "alertdialog",
        ref,
        "aria-labelledby": id,
        "aria-describedby": id + "d",
        children: [
          /* @__PURE__ */ jsx93("h2", { id, children: title }),
          /* @__PURE__ */ jsx93("div", { id: id + "d", children }),
          /* @__PURE__ */ jsxs80("footer", { children: [
            /* @__PURE__ */ jsx93(
              Button,
              {
                variant: "secondary",
                autoFocus: true,
                onClick: () => ref.current?.close(),
                children: cancel
              }
            ),
            /* @__PURE__ */ jsx93(
              Button,
              {
                variant: danger ? "danger" : "primary",
                onClick: () => {
                  ref.current?.close();
                  onConfirm?.();
                },
                children: confirm
              }
            )
          ] })
        ]
      }
    )
  ] });
}

// src/components/Spinner.tsx
import { jsx as jsx94, jsxs as jsxs81 } from "react/jsx-runtime";
function Spinner({
  label,
  hideLabel = false
}) {
  return /* @__PURE__ */ jsxs81("span", { className: "ul-spinner", role: "status", children: [
    /* @__PURE__ */ jsx94("i", { "aria-hidden": "true" }),
    /* @__PURE__ */ jsx94("span", { className: hideLabel ? "ul-sr" : void 0, children: label })
  ] });
}

// src/components/Toaster.tsx
import { useEffect as useEffect10, useRef as useRef13, useState as useState25 } from "react";
import { jsx as jsx95, jsxs as jsxs82 } from "react/jsx-runtime";
function Toaster({
  label = "Notifications",
  notes: initial = [],
  seconds = 6,
  dismiss = "Dismiss"
}) {
  const next = useRef13(initial.length), [held, hold] = useState25(false), [notes, set] = useState25(
    () => initial.map((n, key) => ({ ...n, key, left: Infinity }))
  );
  useEffect10(() => {
    const add2 = (e) => {
      const n = e.detail;
      if (!n?.title) return;
      const stays = n.action || n.tone === "negative";
      set(
        (all) => [
          ...all,
          { ...n, key: next.current++, left: stays ? Infinity : seconds }
        ].slice(-4)
      );
    };
    document.addEventListener("ul-toast", add2);
    return () => document.removeEventListener("ul-toast", add2);
  }, [seconds]);
  const timed = notes.some((n) => n.left < Infinity);
  useEffect10(() => {
    if (held || !timed) return;
    const t = setInterval(
      () => set(
        (all) => all.map((n) => ({ ...n, left: n.left - 1 })).filter((n) => n.left > 0)
      ),
      1e3
    );
    return () => clearInterval(t);
  }, [held, timed]);
  const drop = (key) => set((all) => all.filter((n) => n.key !== key));
  return /* @__PURE__ */ jsx95(
    "section",
    {
      className: "ul-toaster",
      "aria-label": label,
      "data-seconds": seconds,
      "data-dismiss": dismiss,
      onMouseEnter: () => hold(true),
      onMouseLeave: () => hold(false),
      onFocus: () => hold(true),
      onBlur: () => hold(false),
      children: /* @__PURE__ */ jsx95("ol", { "aria-live": "polite", children: notes.map((n) => /* @__PURE__ */ jsxs82("li", { className: "ul-toast", "data-tone": n.tone ?? "neutral", children: [
        /* @__PURE__ */ jsxs82("div", { children: [
          /* @__PURE__ */ jsx95("strong", { children: n.title }),
          n.body && /* @__PURE__ */ jsx95("div", { children: n.body })
        ] }),
        n.action && /* @__PURE__ */ jsx95(
          "button",
          {
            type: "button",
            className: "ul-button",
            "data-variant": "secondary",
            onClick: () => {
              drop(n.key);
              n.onAction?.();
            },
            children: n.action
          }
        ),
        /* @__PURE__ */ jsx95(
          "button",
          {
            type: "button",
            className: "ul-button",
            "data-variant": "quiet",
            onClick: () => drop(n.key),
            children: dismiss
          }
        )
      ] }, n.key)) })
    }
  );
}

// src/components/Banner.tsx
import { useState as useState26 } from "react";
import { jsx as jsx96, jsxs as jsxs83 } from "react/jsx-runtime";
function Banner({
  children,
  tone = "neutral",
  action,
  dismiss,
  onDismiss
}) {
  const [open, set] = useState26(true);
  return /* @__PURE__ */ jsxs83(
    "aside",
    {
      className: "ul-banner",
      "data-tone": tone,
      "aria-label": "Notice",
      hidden: !open,
      children: [
        /* @__PURE__ */ jsxs83("p", { children: [
          children,
          " ",
          action && /* @__PURE__ */ jsx96("a", { href: action.href, children: action.text })
        ] }),
        dismiss && /* @__PURE__ */ jsx96(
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

// src/components/ErrorSummary.tsx
import { useEffect as useEffect11, useId as useId26, useRef as useRef14 } from "react";
import { jsx as jsx97, jsxs as jsxs84 } from "react/jsx-runtime";
function ErrorSummary({
  title = "Check these answers",
  errors,
  focus = false
}) {
  const ref = useRef14(null), id = useId26(), key = errors.map((e) => e.field + e.message).join();
  useEffect11(() => {
    if (focus && key) ref.current?.focus();
  }, [focus, key]);
  if (!errors.length) return null;
  return /* @__PURE__ */ jsxs84(
    "div",
    {
      className: "ul-errors",
      role: "alert",
      "aria-labelledby": id,
      tabIndex: -1,
      ref,
      children: [
        /* @__PURE__ */ jsx97("strong", { id, children: title }),
        /* @__PURE__ */ jsx97("ul", { children: errors.map((e) => /* @__PURE__ */ jsx97("li", { children: /* @__PURE__ */ jsx97(
          "a",
          {
            href: "#" + e.field,
            onClick: (ev) => {
              const el = document.getElementById(e.field);
              if (!el) return;
              ev.preventDefault();
              el.focus();
            },
            children: e.message
          }
        ) }, e.field)) })
      ]
    }
  );
}

// src/components/Separator.tsx
import { jsx as jsx98 } from "react/jsx-runtime";
function Separator({
  label,
  vertical = false
}) {
  return label ? /* @__PURE__ */ jsx98("div", { className: "ul-separator", children: /* @__PURE__ */ jsx98("span", { children: label }) }) : /* @__PURE__ */ jsx98(
    "div",
    {
      className: "ul-separator",
      role: "separator",
      "aria-orientation": vertical ? "vertical" : "horizontal"
    }
  );
}

// src/components/ScrollArea.tsx
import { jsx as jsx99 } from "react/jsx-runtime";
function ScrollArea({
  label,
  height = "16rem",
  children
}) {
  return /* @__PURE__ */ jsx99(
    "div",
    {
      className: "ul-scroll",
      role: "region",
      "aria-label": label,
      tabIndex: 0,
      style: { maxHeight: height },
      children
    }
  );
}

// src/components/Resizable.tsx
import { useRef as useRef15, useState as useState27 } from "react";
import { jsx as jsx100, jsxs as jsxs85 } from "react/jsx-runtime";
function Resizable({
  label,
  start,
  end,
  defaultSize = 50,
  min = 20,
  max = 80,
  onChange
}) {
  const box = useRef15(null), [size2, set] = useState27(defaultSize);
  const move = (v) => {
    const next = Math.round(Math.min(max, Math.max(min, v)));
    set(next);
    onChange?.(next);
  };
  return /* @__PURE__ */ jsxs85(
    "div",
    {
      className: "ul-split",
      ref: box,
      style: {
        gridTemplateColumns: `minmax(0, ${size2}fr) auto minmax(0, ${100 - size2}fr)`
      },
      children: [
        /* @__PURE__ */ jsx100("div", { children: start }),
        /* @__PURE__ */ jsx100(
          "div",
          {
            role: "separator",
            "aria-orientation": "vertical",
            "aria-label": label,
            "aria-valuenow": size2,
            "aria-valuemin": min,
            "aria-valuemax": max,
            tabIndex: 0,
            onPointerDown: (e) => e.currentTarget.setPointerCapture(e.pointerId),
            onPointerMove: (e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId) || !box.current)
                return;
              const r = box.current.getBoundingClientRect();
              move((e.clientX - r.left) / r.width * 100);
            },
            onKeyDown: (e) => {
              const to = {
                ArrowLeft: size2 - 5,
                ArrowRight: size2 + 5,
                Home: min,
                End: max
              }[e.key];
              if (to === void 0) return;
              e.preventDefault();
              move(to);
            }
          }
        ),
        /* @__PURE__ */ jsx100("div", { children: end })
      ]
    }
  );
}

// src/components/AspectRatio.tsx
import { jsx as jsx101 } from "react/jsx-runtime";
function AspectRatio({
  ratio = "16 / 9",
  children
}) {
  return /* @__PURE__ */ jsx101("div", { className: "ul-ratio", style: { aspectRatio: ratio }, children });
}

// src/components/Carousel.tsx
import { useRef as useRef16, useState as useState28 } from "react";
import { jsx as jsx102, jsxs as jsxs86 } from "react/jsx-runtime";
function Carousel({
  label,
  slides,
  previous = "Previous",
  next = "Next"
}) {
  const ref = useRef16(null), [at, set] = useState28(0);
  const go = (i) => {
    const list = ref.current, el = list?.children[i];
    if (!list || !el) return;
    set(i);
    list.scrollTo({ left: el.offsetLeft - list.offsetLeft });
  };
  return /* @__PURE__ */ jsxs86(
    "section",
    {
      className: "ul-carousel",
      "aria-roledescription": "carousel",
      "aria-label": label,
      children: [
        /* @__PURE__ */ jsx102(
          "ul",
          {
            ref,
            tabIndex: 0,
            "aria-label": label,
            onScrollEnd: (e) => {
              const list = e.currentTarget, gaps = [...list.children].map(
                (c) => Math.abs(
                  c.offsetLeft - list.offsetLeft - list.scrollLeft
                )
              );
              if (list.scrollLeft + list.clientWidth < list.scrollWidth - 2)
                set(gaps.indexOf(Math.min(...gaps)));
            },
            children: slides.map((s, i) => /* @__PURE__ */ jsx102("li", { "aria-label": `${i + 1} of ${slides.length}`, children: s }, i))
          }
        ),
        /* @__PURE__ */ jsxs86("div", { className: "ul-row", children: [
          /* @__PURE__ */ jsxs86("span", { role: "status", className: "ul-muted", children: [
            at + 1,
            " of ",
            slides.length
          ] }),
          /* @__PURE__ */ jsxs86("div", { className: "ul-group", role: "group", "aria-label": "Slides", children: [
            /* @__PURE__ */ jsx102(
              "button",
              {
                type: "button",
                className: "ul-button",
                "data-variant": "secondary",
                disabled: at === 0,
                onClick: () => go(at - 1),
                children: previous
              }
            ),
            /* @__PURE__ */ jsx102(
              "button",
              {
                type: "button",
                className: "ul-button",
                "data-variant": "secondary",
                disabled: at === slides.length - 1,
                onClick: () => go(at + 1),
                children: next
              }
            )
          ] })
        ] })
      ]
    }
  );
}

// src/components/ItemList.tsx
import { jsx as jsx103, jsxs as jsxs87 } from "react/jsx-runtime";
function ItemList({
  label,
  items
}) {
  return /* @__PURE__ */ jsx103("ul", { className: "ul-items", "aria-label": label, children: items.map((item) => /* @__PURE__ */ jsxs87("li", { children: [
    item.media && /* @__PURE__ */ jsx103("span", { className: "ul-items-media", children: item.media }),
    /* @__PURE__ */ jsxs87("span", { children: [
      item.href ? /* @__PURE__ */ jsx103("a", { href: item.href, children: item.title }) : /* @__PURE__ */ jsx103("strong", { children: item.title }),
      item.description && /* @__PURE__ */ jsx103("small", { children: item.description })
    ] }),
    item.action && /* @__PURE__ */ jsx103("span", { className: "ul-items-action", children: item.action })
  ] }, item.title)) });
}

// src/components/Kbd.tsx
import { Fragment as Fragment7 } from "react";
import { jsx as jsx104, jsxs as jsxs88 } from "react/jsx-runtime";
function Kbd({ keys }) {
  return /* @__PURE__ */ jsx104("span", { className: "ul-keys", children: keys.map((k, i) => /* @__PURE__ */ jsxs88(Fragment7, { children: [
    i > 0 && /* @__PURE__ */ jsx104("span", { className: "ul-sr", children: " then " }),
    /* @__PURE__ */ jsx104("kbd", { children: k })
  ] }, i)) });
}

// src/components/CodeBlock.tsx
import { useState as useState29 } from "react";
import { jsx as jsx105, jsxs as jsxs89 } from "react/jsx-runtime";
function CodeBlock({
  title,
  code,
  diff = false,
  highlight = [],
  copy: copy2 = "Copy",
  copied = "Copied"
}) {
  const [done, set] = useState29(false);
  return /* @__PURE__ */ jsxs89("figure", { className: "ul-code", children: [
    /* @__PURE__ */ jsxs89("figcaption", { children: [
      /* @__PURE__ */ jsx105("span", { children: title }),
      /* @__PURE__ */ jsx105(
        "button",
        {
          type: "button",
          className: "ul-button",
          "data-variant": "quiet",
          "data-ul-copy": `${copy2}|${copied}`,
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(code);
            } catch {
              return;
            }
            set(true);
            setTimeout(() => set(false), 2e3);
          },
          children: /* @__PURE__ */ jsx105("span", { "aria-live": "polite", children: done ? copied : copy2 })
        }
      )
    ] }),
    /* @__PURE__ */ jsx105("pre", { tabIndex: 0, "aria-label": title, children: /* @__PURE__ */ jsx105("code", { children: code.split("\n").map((l, i) => /* @__PURE__ */ jsx105(
      "span",
      {
        "data-line": diff && l[0] === "+" ? "add" : diff && l[0] === "-" ? "remove" : highlight.includes(i + 1) ? "on" : void 0,
        children: l + "\n"
      },
      i
    )) }) })
  ] });
}

// src/components/Prose.tsx
import { jsx as jsx106 } from "react/jsx-runtime";
function Prose({ children }) {
  return /* @__PURE__ */ jsx106("div", { className: "ul-prose", children });
}

// src/components/Message.tsx
import { jsx as jsx107, jsxs as jsxs90 } from "react/jsx-runtime";
function Message({
  from,
  mine = false,
  time,
  note,
  actions,
  children
}) {
  return /* @__PURE__ */ jsxs90(
    "article",
    {
      className: "ul-message",
      "data-mine": mine || void 0,
      "aria-label": `${from}${time ? `, ${time}` : ""}`,
      children: [
        /* @__PURE__ */ jsxs90("header", { children: [
          /* @__PURE__ */ jsx107("strong", { children: from }),
          time && /* @__PURE__ */ jsx107("small", { children: time })
        ] }),
        /* @__PURE__ */ jsx107("div", { children }),
        (note || actions) && /* @__PURE__ */ jsxs90("footer", { children: [
          note && /* @__PURE__ */ jsx107("small", { children: note }),
          actions
        ] })
      ]
    }
  );
}

// src/components/Conversation.tsx
import { useEffect as useEffect12, useRef as useRef17, useState as useState30 } from "react";
import { jsx as jsx108, jsxs as jsxs91 } from "react/jsx-runtime";
function Conversation({
  label,
  height = "28rem",
  latest = "Jump to latest",
  busy = false,
  footer,
  children
}) {
  const ref = useRef17(null), stuck = useRef17(true), [away, set] = useState30(false);
  useEffect12(() => {
    const el = ref.current;
    if (!el) return;
    const follow = () => {
      if (stuck.current) el.scrollTop = el.scrollHeight;
    }, sizes = new ResizeObserver(follow), nodes = new MutationObserver(follow);
    follow();
    sizes.observe(el);
    nodes.observe(el, { childList: true, subtree: true, characterData: true });
    return () => {
      sizes.disconnect();
      nodes.disconnect();
    };
  }, []);
  return /* @__PURE__ */ jsxs91("section", { className: "ul-chat", "aria-label": label, children: [
    /* @__PURE__ */ jsx108(
      "div",
      {
        className: "ul-chat-log",
        role: "log",
        "aria-label": label,
        "aria-busy": busy,
        tabIndex: 0,
        ref,
        style: { maxHeight: height },
        onScroll: (e) => {
          const el = e.currentTarget;
          stuck.current = el.scrollHeight - el.scrollTop - el.clientHeight < 32;
          set(!stuck.current);
        },
        children
      }
    ),
    /* @__PURE__ */ jsx108(
      "button",
      {
        type: "button",
        className: "ul-button ul-chat-latest",
        "data-variant": "secondary",
        hidden: !away,
        onClick: () => {
          stuck.current = true;
          ref.current?.scrollTo({ top: ref.current.scrollHeight });
        },
        children: latest
      }
    ),
    footer
  ] });
}

// src/components/Attachment.tsx
import { jsx as jsx109, jsxs as jsxs92 } from "react/jsx-runtime";
function Attachment({
  name,
  detail,
  state = "ready",
  progress,
  href,
  preview,
  onRemove
}) {
  const type = name.includes(".") ? name.split(".").at(-1).slice(0, 4) : "file";
  return /* @__PURE__ */ jsxs92("div", { className: "ul-file", "data-state": state, children: [
    preview ? /* @__PURE__ */ jsx109("img", { src: preview, alt: "" }) : /* @__PURE__ */ jsx109("i", { "aria-hidden": "true", children: type }),
    /* @__PURE__ */ jsxs92("span", { children: [
      href ? /* @__PURE__ */ jsx109("a", { href, children: name }) : /* @__PURE__ */ jsx109("strong", { children: name }),
      /* @__PURE__ */ jsx109("small", { children: detail ?? { ready: "Ready", uploading: "Uploading", failed: "Upload failed" }[state] }),
      state === "uploading" && /* @__PURE__ */ jsx109(
        "progress",
        {
          "aria-label": `Uploading ${name}`,
          max: 100,
          value: progress
        }
      )
    ] }),
    onRemove && /* @__PURE__ */ jsx109("button", { type: "button", "aria-label": `Remove ${name}`, onClick: onRemove, children: /* @__PURE__ */ jsx109("span", { "aria-hidden": "true", children: "\xD7" }) })
  ] });
}

// src/components/Trace.tsx
import { Fragment as Fragment8, jsx as jsx110, jsxs as jsxs93 } from "react/jsx-runtime";
function Trace({
  label,
  steps
}) {
  const words = { done: "Done", running: "Running", failed: "Failed" };
  return /* @__PURE__ */ jsx110("ol", { className: "ul-trace", "aria-label": label, children: steps.map((s, i) => {
    const state = s.state ?? "done", line = /* @__PURE__ */ jsxs93(Fragment8, { children: [
      /* @__PURE__ */ jsx110("span", { children: s.title }),
      /* @__PURE__ */ jsxs93("small", { children: [
        /* @__PURE__ */ jsx110("span", { className: state === "done" ? "ul-sr" : void 0, children: words[state] }),
        " ",
        s.time
      ] })
    ] });
    return /* @__PURE__ */ jsx110("li", { "data-state": state, children: s.output ? /* @__PURE__ */ jsxs93("details", { open: state === "failed", children: [
      /* @__PURE__ */ jsx110("summary", { children: line }),
      /* @__PURE__ */ jsx110("div", { children: s.output })
    ] }) : /* @__PURE__ */ jsx110("div", { className: "ul-trace-line", children: line }) }, i);
  }) });
}

// src/components/Marker.tsx
import { jsx as jsx111 } from "react/jsx-runtime";
function Marker({
  children,
  busy = false
}) {
  return /* @__PURE__ */ jsx111(
    "p",
    {
      className: "ul-marker",
      role: busy ? "status" : void 0,
      "data-busy": busy || void 0,
      children: /* @__PURE__ */ jsx111("span", { children })
    }
  );
}

// src/components/Questionnaire.tsx
import { useId as useId27, useRef as useRef18, useState as useState31 } from "react";
import { jsx as jsx112, jsxs as jsxs94 } from "react/jsx-runtime";
function Questionnaire({
  label,
  questions,
  back = "Back",
  next = "Next",
  submit = "Send answers",
  required = "Choose an answer to continue",
  onSubmit
}) {
  const id = useId27(), form = useRef18(null), [at, set] = useState31(0), [error, fail] = useState31(false);
  const sets = () => [...form.current.querySelectorAll("fieldset")], chosen = (f) => [...f.querySelectorAll("input:checked")].map(
    (x) => x.value
  );
  const go = (i) => {
    fail(false);
    set(i);
    requestAnimationFrame(
      () => sets()[i]?.querySelector("legend")?.focus()
    );
  };
  return /* @__PURE__ */ jsxs94(
    "form",
    {
      className: "ul-questions",
      "aria-label": label,
      ref: form,
      "data-ul-required": required,
      "data-ul-next": `${next}|${submit}`,
      onSubmit: (e) => {
        e.preventDefault();
        if (!questions[at].optional && !chosen(sets()[at]).length)
          return fail(true);
        if (at < questions.length - 1) go(at + 1);
        else onSubmit?.(sets().map(chosen));
      },
      children: [
        /* @__PURE__ */ jsxs94("output", { children: [
          "Question ",
          at + 1,
          " of ",
          questions.length
        ] }),
        questions.map((q, i) => /* @__PURE__ */ jsxs94(
          "fieldset",
          {
            hidden: i !== at,
            "data-optional": q.optional || void 0,
            className: q.multiple ? void 0 : "ul-radio",
            children: [
              /* @__PURE__ */ jsx112("legend", { tabIndex: -1, children: q.title }),
              q.hint && /* @__PURE__ */ jsx112("small", { children: q.hint }),
              q.options.map((o) => /* @__PURE__ */ jsxs94("label", { className: q.multiple ? "ul-check" : void 0, children: [
                /* @__PURE__ */ jsx112(
                  "input",
                  {
                    type: q.multiple ? "checkbox" : "radio",
                    name: id + i,
                    value: o,
                    onChange: () => fail(false)
                  }
                ),
                o
              ] }, o))
            ]
          },
          q.title
        )),
        /* @__PURE__ */ jsx112("p", { role: "alert", children: error ? required : "" }),
        /* @__PURE__ */ jsxs94("div", { className: "ul-row", children: [
          /* @__PURE__ */ jsx112(
            "button",
            {
              type: "button",
              className: "ul-button",
              "data-variant": "quiet",
              disabled: at === 0,
              onClick: () => go(at - 1),
              children: back
            }
          ),
          /* @__PURE__ */ jsx112("button", { type: "submit", className: "ul-button", children: at < questions.length - 1 ? next : submit })
        ] })
      ]
    }
  );
}

// src/components/ApprovalCard.tsx
import { useId as useId28, useState as useState32 } from "react";
import { jsx as jsx113, jsxs as jsxs95 } from "react/jsx-runtime";
function ApprovalCard({
  title,
  request,
  effects = [],
  approve = "Allow once",
  deny = "Do not allow",
  outcomes = ["Allowed", "Not allowed"],
  children,
  onDecision
}) {
  const id = useId28(), [done, set] = useState32(null);
  const decide = (ok) => {
    set(ok);
    onDecision?.(ok);
  };
  return /* @__PURE__ */ jsxs95(
    "section",
    {
      className: "ul-approval",
      "aria-labelledby": id,
      "data-ul-outcomes": outcomes.join("|"),
      children: [
        /* @__PURE__ */ jsx113("strong", { id, children: title }),
        children,
        /* @__PURE__ */ jsx113("pre", { tabIndex: 0, "aria-label": "Request", children: /* @__PURE__ */ jsx113("code", { children: request }) }),
        effects.length > 0 && /* @__PURE__ */ jsx113("ul", { children: effects.map((e) => /* @__PURE__ */ jsx113("li", { children: e }, e)) }),
        /* @__PURE__ */ jsx113("div", { role: "status", children: done === null ? "" : outcomes[done ? 0 : 1] }),
        /* @__PURE__ */ jsxs95("footer", { hidden: done !== null, children: [
          /* @__PURE__ */ jsx113(
            "button",
            {
              type: "button",
              className: "ul-button",
              onClick: () => decide(true),
              children: approve
            }
          ),
          /* @__PURE__ */ jsx113(
            "button",
            {
              type: "button",
              className: "ul-button",
              "data-variant": "secondary",
              onClick: () => decide(false),
              children: deny
            }
          )
        ] })
      ]
    }
  );
}

// src/components/LogoCloud.tsx
import { jsx as jsx114, jsxs as jsxs96 } from "react/jsx-runtime";
function LogoCloud({
  title,
  logos
}) {
  return /* @__PURE__ */ jsxs96("section", { className: "ul-logos", "aria-label": title, children: [
    /* @__PURE__ */ jsx114("p", { children: title }),
    /* @__PURE__ */ jsx114("ul", { children: logos.map((l) => /* @__PURE__ */ jsx114("li", { children: l.href ? /* @__PURE__ */ jsx114("a", { href: l.href, "aria-label": l.mark ? l.name : void 0, children: l.mark ?? l.name }) : /* @__PURE__ */ jsx114(
      "span",
      {
        role: l.mark ? "img" : void 0,
        "aria-label": l.mark ? l.name : void 0,
        children: l.mark ?? l.name
      }
    ) }, l.name)) })
  ] });
}

// src/components/Comparison.tsx
import { Fragment as Fragment9 } from "react";
import { Fragment as Fragment10, jsx as jsx115, jsxs as jsxs97 } from "react/jsx-runtime";
function Comparison({
  caption,
  columns,
  groups,
  featured,
  yes = "Included",
  no = "Not included"
}) {
  return /* @__PURE__ */ jsx115(
    "div",
    {
      className: "ul-table ul-compare",
      role: "region",
      "aria-label": caption,
      tabIndex: 0,
      children: /* @__PURE__ */ jsxs97("table", { children: [
        /* @__PURE__ */ jsx115("caption", { children: caption }),
        /* @__PURE__ */ jsx115("thead", { children: /* @__PURE__ */ jsxs97("tr", { children: [
          /* @__PURE__ */ jsx115("td", {}),
          columns.map((c, i) => /* @__PURE__ */ jsxs97(
            "th",
            {
              scope: "col",
              "data-on": i === featured || void 0,
              children: [
                /* @__PURE__ */ jsx115("strong", { children: c.title }),
                c.detail && /* @__PURE__ */ jsx115("small", { children: c.detail }),
                c.action
              ]
            },
            c.title
          ))
        ] }) }),
        /* @__PURE__ */ jsx115("tbody", { children: groups.map((g) => /* @__PURE__ */ jsxs97(Fragment9, { children: [
          /* @__PURE__ */ jsx115("tr", { children: /* @__PURE__ */ jsx115("th", { scope: "colgroup", colSpan: columns.length + 1, children: g.title }) }),
          g.rows.map((r) => /* @__PURE__ */ jsxs97("tr", { children: [
            /* @__PURE__ */ jsx115("th", { scope: "row", children: r.label }),
            r.values.map((v, i) => /* @__PURE__ */ jsx115("td", { "data-on": i === featured || void 0, children: typeof v === "boolean" ? /* @__PURE__ */ jsxs97(Fragment10, { children: [
              /* @__PURE__ */ jsx115("i", { "data-mark": v ? "yes" : "no", "aria-hidden": "true" }),
              /* @__PURE__ */ jsx115("span", { className: "ul-sr", children: v ? yes : no })
            ] }) : v }, i))
          ] }, r.label))
        ] }, g.title)) })
      ] })
    }
  );
}

// src/components/Faq.tsx
import { jsx as jsx116, jsxs as jsxs98 } from "react/jsx-runtime";
function Faq({
  title,
  items,
  children
}) {
  return /* @__PURE__ */ jsxs98("section", { className: "ul-faq", children: [
    /* @__PURE__ */ jsxs98("div", { children: [
      /* @__PURE__ */ jsx116("h2", { children: title }),
      children
    ] }),
    /* @__PURE__ */ jsx116("div", { children: items.map((i) => /* @__PURE__ */ jsx116(Accordion, { title: i.question, children: /* @__PURE__ */ jsx116("div", { className: "ul-muted", children: i.answer }) }, i.question)) })
  ] });
}

// src/components/Team.tsx
import { jsx as jsx117, jsxs as jsxs99 } from "react/jsx-runtime";
function Team({
  title,
  people
}) {
  return /* @__PURE__ */ jsxs99("section", { className: "ul-team", children: [
    /* @__PURE__ */ jsx117("h2", { children: title }),
    /* @__PURE__ */ jsx117("ul", { children: people.map((p) => /* @__PURE__ */ jsxs99("li", { children: [
      p.photo ? /* @__PURE__ */ jsx117("img", { src: p.photo, alt: "" }) : /* @__PURE__ */ jsx117("span", { "aria-hidden": "true", children: /* @__PURE__ */ jsx117(Avatar, { name: p.name }) }),
      /* @__PURE__ */ jsxs99("div", { children: [
        p.href ? /* @__PURE__ */ jsx117("a", { href: p.href, children: p.name }) : /* @__PURE__ */ jsx117("strong", { children: p.name }),
        /* @__PURE__ */ jsx117("small", { children: p.role }),
        p.bio && /* @__PURE__ */ jsx117("p", { children: p.bio })
      ] })
    ] }, p.name)) })
  ] });
}

// src/components/Testimonials.tsx
import { jsx as jsx118, jsxs as jsxs100 } from "react/jsx-runtime";
function Testimonials({
  title,
  quotes
}) {
  return /* @__PURE__ */ jsxs100("section", { className: "ul-quotes", children: [
    /* @__PURE__ */ jsx118("h2", { children: title }),
    /* @__PURE__ */ jsx118("div", { children: quotes.map((q) => /* @__PURE__ */ jsxs100("figure", { children: [
      /* @__PURE__ */ jsx118("blockquote", { children: q.quote }),
      /* @__PURE__ */ jsxs100("figcaption", { children: [
        /* @__PURE__ */ jsx118("strong", { children: q.name }),
        /* @__PURE__ */ jsx118("small", { children: q.role })
      ] })
    ] }, q.name)) })
  ] });
}

// src/components/Integrations.tsx
import { jsx as jsx119, jsxs as jsxs101 } from "react/jsx-runtime";
function Integrations({
  title,
  description,
  items
}) {
  return /* @__PURE__ */ jsxs101("section", { className: "ul-integrations", children: [
    /* @__PURE__ */ jsx119("h2", { children: title }),
    description && /* @__PURE__ */ jsx119("p", { children: description }),
    /* @__PURE__ */ jsx119("ul", { children: items.map((i) => /* @__PURE__ */ jsxs101("li", { children: [
      /* @__PURE__ */ jsx119("span", { "aria-hidden": "true", children: i.mark ?? i.name.slice(0, 2) }),
      /* @__PURE__ */ jsxs101("div", { children: [
        i.href ? /* @__PURE__ */ jsx119("a", { href: i.href, children: i.name }) : /* @__PURE__ */ jsx119("strong", { children: i.name }),
        /* @__PURE__ */ jsx119("small", { children: i.does })
      ] }),
      i.status && /* @__PURE__ */ jsx119("span", { className: "ul-badge", children: i.status })
    ] }, i.name)) })
  ] });
}

// src/components/ContentSection.tsx
import { jsx as jsx120, jsxs as jsxs102 } from "react/jsx-runtime";
function ContentSection({
  title,
  media,
  flip = false,
  children
}) {
  return /* @__PURE__ */ jsxs102("section", { className: "ul-content", "data-flip": flip || void 0, children: [
    /* @__PURE__ */ jsxs102("div", { children: [
      /* @__PURE__ */ jsx120("h2", { children: title }),
      children
    ] }),
    /* @__PURE__ */ jsx120("div", { children: media })
  ] });
}

// src/components/ContactForm.tsx
import { useState as useState33 } from "react";
import { jsx as jsx121, jsxs as jsxs103 } from "react/jsx-runtime";
function ContactForm({
  title,
  children,
  topics = [],
  submit = "Send message",
  sent = "Message sent. We will reply by email.",
  failed = "The message was not sent. Your text is still here, so try again.",
  action,
  onSubmit
}) {
  const [state, set] = useState33("idle");
  return /* @__PURE__ */ jsxs103("section", { className: "ul-contact", children: [
    /* @__PURE__ */ jsxs103("div", { children: [
      /* @__PURE__ */ jsx121("h2", { children: title }),
      children
    ] }),
    /* @__PURE__ */ jsxs103(
      "form",
      {
        action,
        method: action ? "post" : void 0,
        onSubmit: async (e) => {
          if (!onSubmit) return;
          e.preventDefault();
          const form = e.currentTarget;
          set("busy");
          try {
            await onSubmit(new FormData(form));
            form.reset();
            set("sent");
          } catch {
            set("failed");
          }
        },
        children: [
          /* @__PURE__ */ jsx121(Field, { label: "Name", name: "name", autoComplete: "name", required: true }),
          /* @__PURE__ */ jsx121(
            Field,
            {
              label: "Email",
              name: "email",
              type: "email",
              autoComplete: "email",
              required: true
            }
          ),
          topics.length > 0 && /* @__PURE__ */ jsx121(Select, { label: "Topic", name: "topic", options: topics }),
          /* @__PURE__ */ jsx121(Textarea, { label: "Message", name: "message", rows: 5, required: true }),
          /* @__PURE__ */ jsx121(Button, { type: "submit", busy: state === "busy", children: submit }),
          /* @__PURE__ */ jsx121(
            "p",
            {
              role: "status",
              "data-tone": state === "failed" ? "negative" : "positive",
              children: state === "sent" ? sent : state === "failed" ? failed : ""
            }
          )
        ]
      }
    )
  ] });
}

// src/components/AuthForm.tsx
import { useState as useState34 } from "react";
import { Fragment as Fragment11, jsx as jsx122, jsxs as jsxs104 } from "react/jsx-runtime";
var copy = {
  login: { title: "Log in", submit: "Log in" },
  signup: { title: "Create your account", submit: "Create account" },
  reset: { title: "Reset your password", submit: "Send reset link" }
};
function AuthForm({
  mode = "login",
  title = copy[mode].title,
  submit = copy[mode].submit,
  description,
  providers = [],
  forgot,
  footer,
  action,
  onSubmit
}) {
  const [busy, setBusy] = useState34(false), [error, setError] = useState34("");
  return /* @__PURE__ */ jsxs104("section", { className: "ul-auth", children: [
    /* @__PURE__ */ jsx122("h2", { children: title }),
    description && /* @__PURE__ */ jsx122("p", { children: description }),
    providers.length > 0 && /* @__PURE__ */ jsxs104(Fragment11, { children: [
      /* @__PURE__ */ jsx122("ul", { children: providers.map((p) => /* @__PURE__ */ jsx122("li", { children: /* @__PURE__ */ jsxs104("a", { href: p.href, children: [
        p.mark && /* @__PURE__ */ jsx122("span", { "aria-hidden": "true", children: p.mark }),
        p.text
      ] }) }, p.text)) }),
      /* @__PURE__ */ jsx122(Separator, { label: "or" })
    ] }),
    /* @__PURE__ */ jsxs104(
      "form",
      {
        action,
        method: "post",
        onSubmit: async (e) => {
          if (!onSubmit) return;
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setBusy(true);
          setError("");
          try {
            await onSubmit(data);
          } catch (x) {
            setError(
              x instanceof Error && x.message ? x.message : "That did not work. Try again."
            );
          } finally {
            setBusy(false);
          }
        },
        children: [
          /* @__PURE__ */ jsx122("p", { role: "alert", children: error }),
          mode === "signup" && /* @__PURE__ */ jsx122(Field, { label: "Name", name: "name", autoComplete: "name", required: true }),
          /* @__PURE__ */ jsx122(
            Field,
            {
              label: "Email",
              name: "email",
              type: "email",
              autoComplete: "email",
              required: true
            }
          ),
          mode !== "reset" && /* @__PURE__ */ jsx122(
            PasswordField,
            {
              label: "Password",
              name: "password",
              required: true,
              minLength: mode === "signup" ? 12 : void 0,
              hint: mode === "signup" ? "At least 12 characters" : void 0,
              autoComplete: mode === "signup" ? "new-password" : "current-password"
            }
          ),
          mode === "login" && forgot && /* @__PURE__ */ jsx122("a", { href: forgot.href, children: forgot.text }),
          /* @__PURE__ */ jsx122(Button, { type: "submit", busy, children: submit })
        ]
      }
    ),
    footer && /* @__PURE__ */ jsx122("small", { children: footer })
  ] });
}

// src/components/Calendar.tsx
import { jsx as jsx123, jsxs as jsxs105 } from "react/jsx-runtime";
function Calendar({
  month,
  events = []
}) {
  if (!/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(month))
    throw new RangeError("Use YYYY-MM (1000\u20139999)");
  const [year, m] = month.split("-").map(Number);
  const rows = weeks(year, m - 1);
  const days = new Set(rows.flat());
  const agenda = events.filter((e) => days.has(e.date)).sort((a, b) => a.date.localeCompare(b.date));
  return /* @__PURE__ */ jsxs105("div", { className: "ul-month", children: [
    /* @__PURE__ */ jsxs105("table", { children: [
      /* @__PURE__ */ jsxs105("caption", { children: [
        MONTHS[m - 1],
        " ",
        year
      ] }),
      /* @__PURE__ */ jsx123("thead", { children: /* @__PURE__ */ jsx123("tr", { children: DAYS.map((day) => /* @__PURE__ */ jsx123("th", { scope: "col", children: /* @__PURE__ */ jsx123("abbr", { title: day, children: day.slice(0, 2) }) }, day)) }) }),
      /* @__PURE__ */ jsx123("tbody", { children: rows.map((row, i) => /* @__PURE__ */ jsx123("tr", { children: row.map((date, j) => /* @__PURE__ */ jsx123("td", { children: date && /* @__PURE__ */ jsx123(
        "time",
        {
          dateTime: date,
          "data-event": agenda.some((e) => e.date === date),
          children: Number(date.slice(-2))
        }
      ) }, j)) }, i)) })
    ] }),
    agenda.length > 0 && /* @__PURE__ */ jsx123("ul", { children: agenda.map(({ date, href, title }, i) => /* @__PURE__ */ jsxs105("li", { children: [
      /* @__PURE__ */ jsx123("time", { dateTime: date, children: date }),
      " \xB7 ",
      /* @__PURE__ */ jsx123("a", { href, children: title })
    ] }, i)) })
  ] });
}

// src/components/Distribution.tsx
import { jsx as jsx124, jsxs as jsxs106 } from "react/jsx-runtime";
function Distribution({
  label,
  values,
  unit = ""
}) {
  const data = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!data.length) return /* @__PURE__ */ jsxs106("p", { className: "ul-muted", children: [
    label,
    ": No data"
  ] });
  const stats = ["Min", "Q1", "Median", "Q3", "Max"].map((name, i) => {
    const index = i * (data.length - 1) / 4, fraction = index % 1;
    return {
      name,
      value: data[Math.floor(index)] * (1 - fraction) + data[Math.ceil(index)] * fraction
    };
  });
  const low = data[0], high = data[data.length - 1];
  const x = (v) => high === low ? 50 : 2 + 96 * ((v / 2 - low / 2) / (high / 2 - low / 2) || 0);
  return /* @__PURE__ */ jsxs106("figure", { className: "ul-distribution", children: [
    /* @__PURE__ */ jsx124("figcaption", { children: label }),
    /* @__PURE__ */ jsxs106("svg", { viewBox: "0 0 100 12", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx124(
        "path",
        {
          d: `M${x(low)} 6H${x(high)}`,
          stroke: "currentColor",
          strokeWidth: "0.5"
        }
      ),
      /* @__PURE__ */ jsx124(
        "rect",
        {
          x: x(stats[1].value),
          y: "2",
          width: x(stats[3].value) - x(stats[1].value),
          height: "8",
          fill: "var(--ul-accent)"
        }
      ),
      [low, stats[2].value, high].map((v, i) => /* @__PURE__ */ jsx124(
        "path",
        {
          d: `M${x(v)} 0V12`,
          stroke: "currentColor",
          strokeWidth: "0.8"
        },
        i
      ))
    ] }),
    /* @__PURE__ */ jsx124("dl", { children: stats.map((s) => /* @__PURE__ */ jsxs106("div", { children: [
      /* @__PURE__ */ jsx124("dt", { children: s.name }),
      /* @__PURE__ */ jsx124("dd", { children: show(s.value, unit) })
    ] }, s.name)) })
  ] });
}

// src/components/Fieldset.tsx
import { useId as useId29 } from "react";
import { jsx as jsx125, jsxs as jsxs107 } from "react/jsx-runtime";
function Fieldset({
  legend,
  hint,
  disabled,
  children
}) {
  const id = useId29();
  return /* @__PURE__ */ jsxs107(
    "fieldset",
    {
      className: "ul-cluster",
      disabled,
      "aria-describedby": hint ? id : void 0,
      children: [
        /* @__PURE__ */ jsx125("legend", { children: legend }),
        hint && /* @__PURE__ */ jsx125("p", { id, children: hint }),
        children
      ]
    }
  );
}

// src/components/TimePicker.tsx
import { jsx as jsx126 } from "react/jsx-runtime";
function TimePicker({
  minutes = 1,
  ...props
}) {
  if (!Number.isSafeInteger(minutes) || minutes < 1 || minutes > 1440)
    throw new RangeError("Invalid minute interval");
  return /* @__PURE__ */ jsx126(Field, { ...props, type: "time", step: minutes * 60 });
}

// src/components/TaskList.tsx
import { jsx as jsx127, jsxs as jsxs108 } from "react/jsx-runtime";
function TaskList({
  label,
  tasks
}) {
  return /* @__PURE__ */ jsx127("ol", { className: "ul-tasks", "aria-label": label, children: tasks.map(({ title, status, href }, i) => /* @__PURE__ */ jsxs108("li", { children: [
    href ? /* @__PURE__ */ jsx127("a", { href, children: title }) : /* @__PURE__ */ jsx127("span", { children: title }),
    /* @__PURE__ */ jsx127("strong", { children: status })
  ] }, i)) });
}

// src/components/LanguageSelector.tsx
import { jsx as jsx128 } from "react/jsx-runtime";
function LanguageSelector({
  label,
  current,
  links
}) {
  return /* @__PURE__ */ jsx128("nav", { className: "ul-row", "aria-label": label, children: links.map(({ lang, text, href }) => /* @__PURE__ */ jsx128(
    "a",
    {
      href,
      lang,
      hrefLang: lang,
      dir: "auto",
      "aria-current": lang === current ? "page" : void 0,
      children: text
    },
    lang
  )) });
}

// src/components/InPageNavigation.tsx
import { jsx as jsx129, jsxs as jsxs109 } from "react/jsx-runtime";
function InPageNavigation({
  label,
  sections
}) {
  return /* @__PURE__ */ jsxs109("nav", { className: "ul-inset", "aria-label": label, children: [
    /* @__PURE__ */ jsx129("strong", { children: label }),
    /* @__PURE__ */ jsx129("ul", { children: sections.map(({ id, title }) => /* @__PURE__ */ jsx129("li", { children: /* @__PURE__ */ jsx129("a", { href: `#${id}`, children: title }) }, id)) })
  ] });
}

// src/components/SkipLink.tsx
import { jsx as jsx130 } from "react/jsx-runtime";
function SkipLink({
  target,
  children
}) {
  return /* @__PURE__ */ jsx130("a", { className: "ul-skip", href: `#${target}`, children });
}

// src/components/SummaryBox.tsx
import { jsx as jsx131, jsxs as jsxs110 } from "react/jsx-runtime";
function SummaryBox({
  title,
  points
}) {
  return /* @__PURE__ */ jsxs110("aside", { className: "ul-inset", "aria-label": title, children: [
    /* @__PURE__ */ jsx131("strong", { children: title }),
    /* @__PURE__ */ jsx131("ul", { children: points.map((p, i) => /* @__PURE__ */ jsx131("li", { children: p }, i)) })
  ] });
}

// src/components/WarningText.tsx
import { jsxs as jsxs111 } from "react/jsx-runtime";
function WarningText({ title, children }) {
  return /* @__PURE__ */ jsxs111("p", { className: "ul-inset ul-caution", children: [
    /* @__PURE__ */ jsxs111("strong", { children: [
      title,
      ": "
    ] }),
    children
  ] });
}

// src/components/PhaseBanner.tsx
import { jsx as jsx132, jsxs as jsxs112 } from "react/jsx-runtime";
function PhaseBanner({
  phase,
  href,
  link,
  children
}) {
  return /* @__PURE__ */ jsxs112("aside", { className: "ul-row", children: [
    /* @__PURE__ */ jsx132(Badge, { children: phase }),
    /* @__PURE__ */ jsx132("span", { children }),
    /* @__PURE__ */ jsx132("a", { href, children: link })
  ] });
}

// src/components/Feedback.tsx
import { jsx as jsx133, jsxs as jsxs113 } from "react/jsx-runtime";
function Feedback({
  question,
  action,
  yes = "Yes",
  no = "No"
}) {
  return /* @__PURE__ */ jsx133("form", { method: "post", action, children: /* @__PURE__ */ jsxs113("fieldset", { className: "ul-cluster", children: [
    /* @__PURE__ */ jsx133("legend", { children: question }),
    /* @__PURE__ */ jsxs113("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsx133(Button, { name: "helpful", value: "yes", type: "submit", children: yes }),
      /* @__PURE__ */ jsx133(Button, { name: "helpful", value: "no", type: "submit", variant: "secondary", children: no })
    ] })
  ] }) });
}

// src/components/CookieBanner.tsx
import { jsx as jsx134, jsxs as jsxs114 } from "react/jsx-runtime";
function CookieBanner({
  title,
  action,
  policy,
  children
}) {
  return /* @__PURE__ */ jsxs114("form", { className: "ul-inset", "aria-label": title, method: "post", action, children: [
    /* @__PURE__ */ jsx134("strong", { children: title }),
    /* @__PURE__ */ jsxs114("p", { children: [
      children,
      " ",
      /* @__PURE__ */ jsx134("a", { href: policy, children: "Cookie policy" })
    ] }),
    /* @__PURE__ */ jsx134("div", { className: "ul-row", children: ["Accept analytics", "Essential only"].map((text, i) => /* @__PURE__ */ jsx134(
      Button,
      {
        type: "submit",
        name: "analytics",
        value: i ? "no" : "yes",
        variant: "secondary",
        children: text
      },
      text
    )) })
  ] });
}

// src/components/PlanSwitcher.tsx
import { useId as useId30 } from "react";
import { jsx as jsx135, jsxs as jsxs115 } from "react/jsx-runtime";
function PlanSwitcher({
  monthly,
  annual
}) {
  const name = useId30();
  return /* @__PURE__ */ jsxs115("fieldset", { className: "ul-cluster ul-period", children: [
    /* @__PURE__ */ jsx135("legend", { children: "Billing period" }),
    /* @__PURE__ */ jsxs115("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsxs115("label", { children: [
        /* @__PURE__ */ jsx135("input", { name, type: "radio", value: "month", defaultChecked: true }),
        " ",
        "Monthly"
      ] }),
      /* @__PURE__ */ jsxs115("label", { children: [
        /* @__PURE__ */ jsx135("input", { name, type: "radio", value: "year" }),
        " Annual"
      ] })
    ] }),
    /* @__PURE__ */ jsx135("div", { "data-term": "month", children: monthly }),
    /* @__PURE__ */ jsx135("div", { "data-term": "year", children: annual })
  ] });
}

// src/components/FeatureSpotlight.tsx
import { jsx as jsx136, jsxs as jsxs116 } from "react/jsx-runtime";
function FeatureSpotlight({
  title,
  items,
  media
}) {
  return /* @__PURE__ */ jsxs116("section", { className: "ul-grid", children: [
    /* @__PURE__ */ jsxs116("div", { children: [
      /* @__PURE__ */ jsx136("h2", { children: title }),
      items.map((it, i) => /* @__PURE__ */ jsxs116("details", { className: "ul-fold", open: i === 0, children: [
        /* @__PURE__ */ jsx136("summary", { children: it.title }),
        it.body
      ] }, i))
    ] }),
    media
  ] });
}

// src/components/CaseStudy.tsx
import { jsx as jsx137, jsxs as jsxs117 } from "react/jsx-runtime";
function CaseStudy({
  category,
  title,
  href,
  link,
  children
}) {
  return /* @__PURE__ */ jsxs117("article", { className: "ul-case", children: [
    /* @__PURE__ */ jsx137("small", { children: category }),
    /* @__PURE__ */ jsx137("h2", { children: title }),
    /* @__PURE__ */ jsx137("div", { children }),
    /* @__PURE__ */ jsxs117("a", { href, children: [
      link,
      " ",
      /* @__PURE__ */ jsx137("span", { "aria-hidden": "true", children: "\u2192" })
    ] })
  ] });
}

// src/components/Newsletter.tsx
import { jsx as jsx138, jsxs as jsxs118 } from "react/jsx-runtime";
function Newsletter({
  title,
  action,
  description
}) {
  return /* @__PURE__ */ jsxs118(
    "form",
    {
      className: "ul-cluster",
      method: "post",
      action,
      "aria-label": title,
      children: [
        /* @__PURE__ */ jsx138("strong", { children: title }),
        /* @__PURE__ */ jsx138("span", { children: description }),
        /* @__PURE__ */ jsx138(
          Field,
          {
            name: "email",
            label: "Email",
            type: "email",
            autoComplete: "email",
            required: true
          }
        ),
        /* @__PURE__ */ jsx138(Button, { type: "submit", children: "Subscribe" })
      ]
    }
  );
}

// src/components/Direction.tsx
import { jsx as jsx139 } from "react/jsx-runtime";
function Direction({
  dir = "auto",
  lang,
  children
}) {
  return /* @__PURE__ */ jsx139("div", { className: "ul-direction", dir, lang, children });
}

// src/components/Link.tsx
import { jsx as jsx140, jsxs as jsxs119 } from "react/jsx-runtime";
function Link({
  href,
  children,
  back = false,
  newTab = false
}) {
  return /* @__PURE__ */ jsxs119(
    "a",
    {
      className: "ul-route",
      href,
      target: newTab ? "_blank" : void 0,
      rel: newTab ? "noopener noreferrer" : void 0,
      children: [
        back && /* @__PURE__ */ jsx140("span", { "aria-hidden": "true", children: "\u2190 " }),
        children,
        newTab && " (opens in new tab)"
      ]
    }
  );
}

// src/components/Icon.tsx
import { jsx as jsx141 } from "react/jsx-runtime";
var paths = {
  check: "M4 12l5 5L20 6",
  close: "M5 5l14 14M5 19L19 5",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2",
  location: "M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12M12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6"
};
function Icon({
  name,
  label
}) {
  return /* @__PURE__ */ jsx141(
    "svg",
    {
      className: "ul-symbol",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      role: label ? "img" : void 0,
      "aria-label": label,
      "aria-hidden": !label,
      children: /* @__PURE__ */ jsx141("path", { d: paths[name] })
    }
  );
}

// src/components/IconList.tsx
import { jsx as jsx142, jsxs as jsxs120 } from "react/jsx-runtime";
function IconList({ items }) {
  return /* @__PURE__ */ jsx142("ul", { className: "ul-icon-list", children: items.map(({ icon, text }, i) => /* @__PURE__ */ jsxs120("li", { children: [
    /* @__PURE__ */ jsx142("span", { "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ jsx142("div", { children: text })
  ] }, i)) });
}

// src/components/Identifier.tsx
import { jsx as jsx143, jsxs as jsxs121 } from "react/jsx-runtime";
function Identifier({
  service,
  owner,
  href,
  policies
}) {
  return /* @__PURE__ */ jsxs121("section", { className: "ul-inset", "aria-label": service, children: [
    /* @__PURE__ */ jsxs121("div", { children: [
      service,
      " \xB7 Maintained by ",
      /* @__PURE__ */ jsx143("a", { href, children: owner })
    ] }),
    /* @__PURE__ */ jsx143("nav", { className: "ul-row", "aria-label": `${service} policies`, children: policies.map((p) => /* @__PURE__ */ jsx143("a", { href: p.href, children: p.title }, p.href)) })
  ] });
}

// src/components/InputMask.tsx
import { jsx as jsx144 } from "react/jsx-runtime";
function InputMask({
  label,
  groups,
  name,
  required = false,
  defaultValue
}) {
  const total = groups.reduce((a, b) => a + b, 0);
  if (!groups.length || total > 64 || !groups.every((n) => Number.isInteger(n) && n > 0))
    throw new RangeError("Expected 1\u201364 digits");
  const pattern = groups.map((n) => `([0-9]{${n}})`).join("-?");
  return /* @__PURE__ */ jsx144(
    Field,
    {
      label,
      name,
      defaultValue,
      required,
      type: "text",
      inputMode: "numeric",
      "data-ul-mask": groups.join(","),
      pattern,
      hint: `Enter ${total} digits, with or without hyphens: ${groups.map((n) => "0".repeat(n)).join("-")}`,
      onBlur: (e) => {
        const field = e.currentTarget;
        const match = field.value.match(new RegExp(`^${pattern}$`));
        if (match) field.value = match.slice(1).join("-");
      }
    }
  );
}

// src/components/ExitThisPage.tsx
import { jsx as jsx145 } from "react/jsx-runtime";
function ExitThisPage({
  href,
  label = "Exit this page"
}) {
  const url = new URL(href);
  if (url.protocol !== "https:" || url.username || url.password)
    throw new TypeError("Choose a trusted HTTPS destination");
  return /* @__PURE__ */ jsx145(
    "a",
    {
      className: "ul-button",
      "data-variant": "danger",
      href: url.href,
      rel: "nofollow noreferrer",
      draggable: false,
      children: label
    }
  );
}
export {
  Accordion,
  ActionMenu,
  Alert,
  AlertDialog,
  Analytics,
  ApprovalCard,
  AspectRatio,
  Attachment,
  AuthForm,
  Avatar,
  AvatarGroup,
  Badge,
  Banner,
  BarChart,
  BarList,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Calendar,
  CallToAction,
  Card,
  Carousel,
  CaseStudy,
  CategoryBar,
  Checkbox,
  CheckboxGroup,
  CodeBlock,
  CodeWindow,
  ColumnChart,
  ComboChart,
  Combobox,
  CommandPalette,
  Comparison,
  ContactForm,
  ContentSection,
  ContextMenu,
  Conversation,
  CookieBanner,
  DataGrid,
  DataTable,
  DatePicker,
  DateRangePicker,
  DescriptionList,
  Dialog,
  Direction,
  Distribution,
  DonutChart,
  Drawer,
  EmptyState,
  ErrorSummary,
  ExitThisPage,
  Faq,
  FeatureList,
  FeatureSpotlight,
  Feedback,
  Field,
  Fieldset,
  FileUpload,
  Footer,
  Funnel,
  Gauge,
  Header,
  Heatmap,
  Hero,
  HoverCard,
  Icon,
  IconList,
  Identifier,
  InPageNavigation,
  InputGroup,
  InputMask,
  Integrations,
  ItemList,
  Kbd,
  LanguageSelector,
  Leaderboard,
  LevelMeter,
  LineChart,
  Link,
  LogoCloud,
  Marker,
  Menu,
  Menubar,
  Message,
  Metric,
  MultiSelect,
  NavigationMenu,
  Newsletter,
  OtpField,
  Pagination,
  PasswordField,
  PhaseBanner,
  PlanSwitcher,
  Popover,
  Pricing,
  Progress,
  ProgressCircle,
  PromptBox,
  Prose,
  Questionnaire,
  Quote,
  RadioCards,
  RadioGroup,
  Resizable,
  Ruler,
  ScrollArea,
  SearchBar,
  SearchList,
  SegmentedControl,
  Select,
  Separator,
  Sidebar,
  Skeleton,
  SkipLink,
  Slider,
  SparkLine,
  SpecList,
  Spinner,
  StatCard,
  StatStrip,
  Stepper,
  Steps,
  Sticker,
  SummaryBox,
  Switch,
  Tabs,
  TaskList,
  Team,
  Testimonials,
  Textarea,
  ThemeSwitcher,
  Ticket,
  TimePicker,
  Timeline,
  Toast,
  Toaster,
  Toggle,
  ToggleGroup,
  Toolbar,
  Tooltip,
  Trace,
  Tracker,
  TrendChart,
  WarningText
};
