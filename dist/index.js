"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useState, useRef, } from "react";
export function Button({ variant = "primary", busy, disabled, children, className = "", ...props }) {
    return (_jsx("button", { type: "button", ...props, className: `ul-button ${className}`, "data-variant": variant, "aria-busy": busy, disabled: disabled || busy, children: busy ? "Working…" : children }));
}
export function Field({ label, hint, error, ...props }) {
    const id = useId();
    return (_jsxs("label", { className: "ul-field", children: [label, _jsx("input", { ...props, "aria-invalid": error ? true : (props["aria-invalid"] ?? false), "aria-describedby": [props["aria-describedby"], (error || hint) && id]
                    .filter(Boolean)
                    .join(" ") || undefined }), (error || hint) && (_jsx("small", { id: id, role: error ? "alert" : undefined, children: error || hint }))] }));
}
export function Textarea({ label, ...p }) {
    return (_jsxs("label", { className: "ul-field", children: [label, _jsx("textarea", { ...p })] }));
}
export function Select({ label, options, ...p }) {
    return (_jsxs("label", { className: "ul-field", children: [label, _jsx("select", { ...p, children: options.map((o) => (_jsx("option", { children: o }, o))) })] }));
}
export function Checkbox({ label, ...p }) {
    return (_jsxs("label", { className: "ul-check", children: [_jsx("input", { ...p, type: "checkbox" }), label] }));
}
export function Switch(p) {
    return _jsx(Checkbox, { ...p, role: "switch" });
}
export function RadioGroup({ label, options, name, }) {
    const id = useId();
    return (_jsxs("fieldset", { className: "ul-radio", children: [_jsx("legend", { children: label }), options.map((o) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: name || id, value: o }), o] }, o)))] }));
}
export function Badge({ children, tone = "neutral", }) {
    return (_jsx("span", { className: "ul-badge", "data-tone": tone, children: children }));
}
export function Alert({ title, children, tone = "neutral", }) {
    return (_jsxs("div", { className: "ul-alert", "data-tone": tone, role: tone === "negative" ? "alert" : "status", children: [_jsx("strong", { children: title }), _jsx("div", { children: children })] }));
}
export function EmptyState({ title, children }) {
    return (_jsxs("div", { className: "ul-empty", children: [_jsx("strong", { children: title }), _jsx("div", { children: children })] }));
}
export function Avatar({ name }) {
    return (_jsx("span", { className: "ul-avatar", role: "img", "aria-label": name, children: name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((s) => s[0])
            .join("")
            .toUpperCase() }));
}
export function Progress({ label, value }) {
    return (_jsxs("label", { className: "ul-field", children: [label, _jsx("progress", { max: 100, value: value })] }));
}
export function Accordion({ title, children }) {
    return (_jsxs("details", { className: "ul-fold", children: [_jsx("summary", { children: title }), children] }));
}
export function Dialog({ trigger, title, children, close = "Close", }) {
    const ref = useRef(null), id = useId();
    return (_jsxs(_Fragment, { children: [_jsx(Button, { onClick: () => ref.current?.showModal(), children: trigger }), _jsxs("dialog", { className: "ul-modal", ref: ref, "aria-labelledby": id, children: [_jsx("h2", { id: id, children: title }), children, _jsx("footer", { children: _jsx(Button, { variant: "secondary", onClick: () => ref.current?.close(), children: close }) })] })] }));
}
export function Tabs({ label, items, }) {
    const [active, set] = useState(0), id = useId();
    const selected = Math.min(active, items.length - 1);
    return (_jsxs("div", { children: [_jsx("div", { className: "ul-tabs", role: "tablist", "aria-label": label, children: items.map(({ title }, i) => (_jsx("button", { type: "button", id: id + i, "aria-controls": id + "p" + i, role: "tab", tabIndex: selected === i ? 0 : -1, "aria-selected": selected === i, onClick: () => set(i), onKeyDown: (e) => {
                        const n = items.length;
                        const j = {
                            ArrowRight: (i + 1) % n,
                            ArrowLeft: (i + n - 1) % n,
                            Home: 0,
                            End: n - 1,
                        }[e.key];
                        if (typeof j === "number") {
                            e.preventDefault();
                            set(j);
                            document.getElementById(id + j)?.focus();
                        }
                    }, children: title }, i))) }), items.map(({ body }, i) => (_jsx("div", { role: "tabpanel", className: "ul-panel", tabIndex: 0, hidden: i !== selected, id: id + "p" + i, "aria-labelledby": id + i, children: body }, i)))] }));
}
export function Breadcrumbs({ items, label = "Breadcrumb", }) {
    return (_jsx("nav", { className: "ul-crumb", "aria-label": label, children: items.map(({ title, href }, i) => (_jsx("a", { "aria-current": i === items.length - 1 ? "page" : undefined, href: href, children: title }, href))) }));
}
export function Metric({ label, value, detail, }) {
    return (_jsxs("div", { className: "ul-metric", children: [_jsx("span", { children: label }), _jsx("strong", { children: value }), detail] }));
}
export function TrendChart({ label, data }) {
    if (!data.length || !data.every(Number.isFinite))
        return _jsx("p", { className: "ul-muted", children: "No data" });
    const low = data.reduce((a, b) => Math.min(a, b)), high = data.reduce((a, b) => Math.max(a, b));
    const scale = Math.max(Math.abs(low), Math.abs(high)) || 1;
    const points = data.map((v, i) => [
        data.length === 1 ? 240 : 8 + (464 * i) / (data.length - 1),
        low === high
            ? 75
            : 135 - (120 * (v / scale - low / scale)) / (high / scale - low / scale),
    ]);
    const last = points[points.length - 1];
    return (_jsxs("figure", { className: "ul-chart", children: [_jsx("figcaption", { children: label }), _jsxs("svg", { role: "img", "aria-label": label + ": " + data.join(", "), viewBox: "0 0 480 150", children: [[15, 55, 95, 135].map((y) => (_jsx("path", { d: `M8 ${y}h464`, stroke: "var(--ul-line)", strokeDasharray: "3 4" }, y))), _jsx("polyline", { fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinejoin: "round", points: points.map((p) => p.join(",")).join(" ") }), _jsx("circle", { cx: last[0], cy: last[1], r: "5", fill: "currentColor" })] }), _jsxs("div", { className: "ul-row", children: [_jsxs("span", { children: ["Min ", low] }), _jsxs("span", { children: ["Max ", high] })] })] }));
}
export function BarList({ items }) {
    if (!items.length ||
        items.some((i) => !Number.isFinite(i.value) || i.value < 0))
        return _jsx("p", { className: "ul-muted", children: "No data" });
    const max = items.reduce((m, i) => Math.max(m, i.value), 0) || 1;
    return (_jsx("div", { className: "ul-bars", children: items.map(({ label, value }, i) => (_jsx(Progress, { label: `${label} · ${value}`, value: 100 * (value / max) }, i))) }));
}
export function DataTable({ caption, columns, rows, }) {
    const [sort, set] = useState({ i: -1, dir: 1 });
    const numeric = sort.i >= 0 &&
        rows.every((row) => {
            const value = row[sort.i];
            return String(value).trim() !== "" && Number.isFinite(Number(value));
        });
    const ordered = sort.i < 0
        ? rows
        : [...rows].sort((a, b) => {
            const x = a[sort.i], y = b[sort.i];
            return (sort.dir *
                (numeric
                    ? Number(x) - Number(y)
                    : String(x).localeCompare(String(y), undefined, {
                        numeric: true,
                    })));
        });
    return (_jsx("div", { className: "ul-table", role: "region", "aria-label": caption, tabIndex: 0, children: _jsxs("table", { children: [_jsx("caption", { children: caption }), _jsx("thead", { children: _jsx("tr", { children: columns.map((c, i) => (_jsx("th", { scope: "col", "aria-sort": sort.i === i
                                ? sort.dir === 1
                                    ? "ascending"
                                    : "descending"
                                : "none", children: _jsxs("button", { type: "button", onClick: () => set({ i, dir: sort.i === i ? -sort.dir : 1 }), children: [c, " ", sort.i === i ? (sort.dir === 1 ? "↑" : "↓") : "↕"] }) }, i))) }) }), _jsx("tbody", { children: ordered.length ? (ordered.map((row, i) => (_jsx("tr", { children: row.map((v, j) => (_jsx("td", { children: v }, j))) }, i)))) : (_jsx("tr", { children: _jsx("td", { colSpan: columns.length, children: "No results" }) })) })] }) }));
}
export function Analytics({ label, data }) {
    return (_jsxs("section", { className: "ul-stack", children: [_jsx(Metric, { label: label, value: data.at(-1)?.value ?? "—", detail: data.at(-1)?.label }), _jsx(TrendChart, { label: label, data: data.map((d) => d.value) }), _jsx(DataTable, { caption: "Series", columns: ["Period", label], rows: data.map((d) => [d.label, d.value]) })] }));
}
export function Header({ brand, children }) {
    return (_jsxs("header", { className: "ul-row ul-line", children: [_jsx("strong", { children: brand }), _jsx("nav", { className: "ul-links", children: children })] }));
}
export function Hero({ title, description, children, }) {
    return (_jsxs("section", { className: "ul-hero", children: [_jsx("h1", { children: title }), _jsx("p", { children: description }), children] }));
}
export function FeatureList({ items, }) {
    return (_jsx("dl", { className: "ul-features", children: items.map((item) => (_jsxs("div", { children: [_jsx("dt", { children: item.title }), _jsx("dd", { children: item.description })] }, item.title))) }));
}
export function Pricing({ title, price, features, children, }) {
    return (_jsxs("section", { className: "ul-plan", children: [_jsx(Metric, { label: title, value: price }), _jsx("ul", { children: features.map((f) => (_jsx("li", { children: f }, f))) }), children] }));
}
export function Quote({ author, children }) {
    return (_jsxs("figure", { className: "ul-quote", children: [_jsx("blockquote", { children: children }), _jsx("figcaption", { children: author })] }));
}
export function CallToAction({ title, children, }) {
    return (_jsxs("section", { className: "ul-row ul-cta", children: [_jsx("h2", { children: title }), children] }));
}
export function Footer({ credit, children }) {
    return (_jsxs("footer", { className: "ul-row ul-line", children: [_jsx("small", { children: credit }), _jsx("div", { className: "ul-links", children: children })] }));
}
export function Timeline({ events, }) {
    return (_jsx("ol", { className: "ul-timeline", children: events.map(({ date, title }, i) => (_jsxs("li", { children: [_jsx("small", { children: date }), title] }, i))) }));
}
export function SearchList({ label, items, }) {
    const [q, set] = useState("");
    const filtered = items.filter((s) => s.toLowerCase().includes(q.trim().toLowerCase()));
    return (_jsxs("div", { className: "ul-stack", children: [_jsx(Field, { type: "search", label: label, value: q, onChange: (e) => set(e.target.value) }), _jsxs("div", { role: "status", children: [filtered.length, " results"] }), _jsx("ul", { children: filtered.map((s, i) => (_jsx("li", { children: s }, i))) })] }));
}
