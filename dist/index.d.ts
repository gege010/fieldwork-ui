import { type ReactNode as Node, type ComponentPropsWithoutRef as Props } from "react";
type Children = {
    children: Node;
};
type Tone = "neutral" | "positive" | "negative";
type Datum = {
    label: string;
    value: number;
};
export declare function Button({ variant, busy, disabled, children, className, ...props }: Props<"button"> & {
    variant?: "primary" | "secondary" | "danger" | "quiet";
    busy?: boolean;
}): import("react").JSX.Element;
export declare function Field({ label, hint, error, ...props }: Props<"input"> & {
    label: string;
    hint?: string;
    error?: string;
}): import("react").JSX.Element;
export declare function Textarea({ label, ...p }: Props<"textarea"> & {
    label: string;
}): import("react").JSX.Element;
export declare function Select({ label, options, ...p }: Props<"select"> & {
    label: string;
    options: string[];
}): import("react").JSX.Element;
export declare function Checkbox({ label, ...p }: Props<"input"> & {
    label: string;
}): import("react").JSX.Element;
export declare function Switch(p: Props<"input"> & {
    label: string;
}): import("react").JSX.Element;
export declare function RadioGroup({ label, options, name, }: {
    label: string;
    options: string[];
    name?: string;
}): import("react").JSX.Element;
export declare function Badge({ children, tone, }: Children & {
    tone?: Tone;
}): import("react").JSX.Element;
export declare function Alert({ title, children, tone, }: Children & {
    title: string;
    tone?: Tone;
}): import("react").JSX.Element;
export declare function EmptyState({ title, children }: Children & {
    title: string;
}): import("react").JSX.Element;
export declare function Skeleton({ lines, label, }: {
    lines?: number;
    label?: string;
}): import("react").JSX.Element;
export declare function Toast({ title, children, tone, dismiss, onDismiss, }: Children & {
    title: string;
    tone?: Tone;
    dismiss?: string;
    onDismiss?: () => void;
}): import("react").JSX.Element;
export declare function Avatar({ name }: {
    name: string;
}): import("react").JSX.Element;
export declare function AvatarGroup({ label, names, max, }: {
    label: string;
    names: string[];
    max?: number;
}): import("react").JSX.Element;
export declare function Progress({ label, value }: {
    label: string;
    value: number;
}): import("react").JSX.Element;
export declare function Accordion({ title, children }: Children & {
    title: string;
}): import("react").JSX.Element;
export declare function Menu({ label, items, }: {
    label: string;
    items: {
        title: string;
        href: string;
    }[];
}): import("react").JSX.Element;
export declare function Pagination({ page, total, href, label, previous, next, }: {
    page: number;
    total: number;
    href: (page: number) => string;
    label?: string;
    previous?: string;
    next?: string;
}): import("react").JSX.Element;
export declare function Steps({ label, steps, current, done, }: {
    label: string;
    steps: string[];
    current: number;
    done?: string;
}): import("react").JSX.Element;
export declare function Sidebar({ label, sections, }: {
    label: string;
    sections: {
        title: string;
        items: {
            title: string;
            href: string;
            count?: number;
            current?: boolean;
        }[];
    }[];
}): import("react").JSX.Element;
export declare function CommandPalette({ label, groups, onSelect, }: {
    label: string;
    groups: {
        title: string;
        items: string[];
    }[];
    onSelect?: (command: string) => void;
}): import("react").JSX.Element;
export declare function Dialog({ trigger, title, children, close, }: Children & {
    trigger: string;
    title: string;
    close?: string;
}): import("react").JSX.Element;
export declare function Drawer({ trigger, title, children, close, side, }: Children & {
    trigger: string;
    title: string;
    close?: string;
    side?: "start" | "end";
}): import("react").JSX.Element;
export declare function Popover({ label, title, children, }: {
    label: string;
    title: string;
    children: Node;
}): import("react").JSX.Element;
export declare function Tooltip({ tip, children, }: {
    tip: string;
    children: ReactElement<HTMLAttributes<HTMLElement>>;
}): import("react").JSX.Element;
export declare function Card({ title, description, meta, media, footer, href, variant, children, }: {
    title: string;
    description?: Node;
    meta?: Node;
    media?: Node;
    footer?: Node;
    href?: string;
    variant?: "outline" | "raised" | "tint" | "ghost";
    children?: Node;
}): import("react").JSX.Element;
export declare function Tabs({ label, items, }: {
    label: string;
    items: {
        title: string;
        body: Node;
    }[];
}): import("react").JSX.Element;
export declare function Breadcrumbs({ items, label, }: {
    items: {
        title: string;
        href: string;
    }[];
    label?: string;
}): import("react").JSX.Element;
export declare function Metric({ label, value, detail, }: {
    label: string;
    value: Node;
    detail?: Node;
}): import("react").JSX.Element;
export declare function StatCard({ label, value, delta, trend, good, data, detail, }: {
    label: string;
    value: Node;
    delta?: string;
    trend?: "up" | "down";
    good?: boolean;
    data?: number[];
    detail?: Node;
}): import("react").JSX.Element;
export declare function TrendChart({ label, data }: {
    label: string;
    data: number[];
}): import("react").JSX.Element;
export declare function BarList({ items }: {
    items: Datum[];
}): import("react").JSX.Element;
export declare function DataTable({ caption, columns, rows, }: {
    caption: string;
    columns: string[];
    rows: (string | number)[][];
}): import("react").JSX.Element;
export declare function Analytics({ label, data }: {
    label: string;
    data: Datum[];
}): import("react").JSX.Element;
export declare function Header({ brand, children }: Children & {
    brand: string;
}): import("react").JSX.Element;
export declare function Hero({ title, description, children, }: {
    title: string;
    description: string;
} & Children): import("react").JSX.Element;
export declare function FeatureList({ items, }: {
    items: {
        title: string;
        description: string;
    }[];
}): import("react").JSX.Element;
export declare function Pricing({ title, price, features, children, }: Children & {
    title: string;
    price: string;
    features: string[];
}): import("react").JSX.Element;
export declare function Quote({ author, children }: Children & {
    author: string;
}): import("react").JSX.Element;
export declare function CallToAction({ title, children, }: Children & {
    title: string;
}): import("react").JSX.Element;
export declare function Footer({ credit, children }: Children & {
    credit: string;
}): import("react").JSX.Element;
export declare function Timeline({ events, }: {
    events: {
        date: string;
        title: string;
    }[];
}): import("react").JSX.Element;
export declare function DescriptionList({ items, }: {
    items: {
        term: string;
        detail: Node;
    }[];
}): import("react").JSX.Element;
export declare function SearchList({ label, items, }: {
    label: string;
    items: string[];
}): import("react").JSX.Element;
export declare function SegmentedControl({ label, options, name, defaultValue, onChange, }: {
    label: string;
    options: string[];
    name?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
}): import("react").JSX.Element;
export declare function Slider({ label, unit, min, max, defaultValue, onChange, ...props }: Omit<Props<"input">, "type" | "defaultValue" | "onChange"> & {
    label: string;
    unit?: string;
    min?: number;
    max?: number;
    defaultValue?: number;
    onChange?: (value: number) => void;
}): import("react").JSX.Element;
export declare function Combobox({ label, options, hint, placeholder, onSelect, }: {
    label: string;
    options: string[];
    hint?: string;
    placeholder?: string;
    onSelect?: (value: string) => void;
}): import("react").JSX.Element;
export declare function DatePicker({ label, value: initial, hint, onChange, }: {
    label: string;
    value?: string;
    hint?: string;
    onChange?: (value: string) => void;
}): import("react").JSX.Element;
export declare function FileUpload({ label, hint, files: initial, ...props }: Props<"input"> & {
    label: string;
    hint?: string;
    files?: {
        name: string;
        size: number;
    }[];
}): import("react").JSX.Element;
export {};
