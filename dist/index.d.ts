import { type ReactNode as Node, type ReactElement, type HTMLAttributes, type ComponentPropsWithoutRef as Props } from "react";
type Children = {
    children: Node;
};
type Tone = "neutral" | "positive" | "negative";
type Datum = {
    label: string;
    value: number;
};
/** One line, area or bar series. Values line up with the chart's labels. */
type Series = {
    name: string;
    values: (number | null)[];
};
/** A menu entry, or "-" for a separator. */
type MenuEntry = "-" | {
    label: string;
    onSelect?: () => void;
    href?: string;
    shortcut?: string;
    checked?: boolean;
    disabled?: boolean;
    danger?: boolean;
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
export declare function Textarea({ label, count, ...p }: Props<"textarea"> & {
    label: string;
    /** Show how many characters are left. Needs maxLength. */
    count?: boolean;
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
/** A row of related figures split by thin rules. */
export declare function StatStrip({ items, }: {
    items: {
        label: string;
        value: Node;
        detail?: Node;
    }[];
}): import("react").JSX.Element;
/** Vertical columns, drawn as bars or stacked dots, with an optional
 *  highlighted range and one annotated column. */
export declare function ColumnChart({ label, data, highlight, marker, variant, unit, }: {
    label: string;
    data: Datum[];
    highlight?: [number, number];
    marker?: {
        index: number;
        text: string;
    };
    variant?: "bars" | "dots";
    unit?: string;
}): import("react").JSX.Element;
/** Stages that narrow as people drop out, with counts and step conversion. */
export declare function Funnel({ label, stages }: {
    label: string;
    stages: Datum[];
}): import("react").JSX.Element;
/** A ring of ticks that fills toward a goal. */
export declare function Gauge({ label, value, max, display, detail, }: {
    label: string;
    value: number;
    max?: number;
    display?: string;
    detail?: Node;
}): import("react").JSX.Element;
/** A grid of rows by columns where darker cells mean more. Built as a table,
 *  so every value is also readable as text. */
export declare function Heatmap({ label, rows, columns, values, unit, }: {
    label: string;
    rows: string[];
    columns: string[];
    values: number[][];
    unit?: string;
}): import("react").JSX.Element;
/** Ranked people or items with a value and a small trend. */
export declare function Leaderboard({ label, items, }: {
    label: string;
    items: {
        name: string;
        value: string;
        trend?: number[];
    }[];
}): import("react").JSX.Element;
/** A segmented level, like a battery, with an optional projected share. */
export declare function LevelMeter({ label, value, projected, segments, detail, }: {
    label: string;
    value: number;
    projected?: number;
    segments?: number;
    detail?: Node;
}): import("react").JSX.Element;
/** Parts of a span of time laid along a measuring scale. */
export declare function Ruler({ label, total, unit, parts, tick, }: {
    label: string;
    total: number;
    unit?: string;
    parts: {
        label: string;
        start: number;
        end: number;
    }[];
    tick?: number;
}): import("react").JSX.Element;
/** A number you nudge up or down, or type. */
export declare function Stepper({ label, defaultValue, min, max, step, unit, onChange, }: {
    label: string;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    onChange?: (value: number) => void;
}): import("react").JSX.Element;
/** A text box for a request, with options under it and one send button. */
export declare function PromptBox({ label, placeholder, options, optionsLabel, submit, onSubmit, }: {
    label: string;
    placeholder?: string;
    options?: string[];
    optionsLabel?: string;
    submit?: string;
    onSubmit?: (text: string, option?: string) => void;
}): import("react").JSX.Element;
/** Several search fields joined into one bar, like a booking search. */
export declare function SearchBar({ label, fields, submit, onSubmit, }: {
    label: string;
    fields: {
        label: string;
        placeholder?: string;
        defaultValue?: string;
        name?: string;
    }[];
    submit?: string;
    onSubmit?: (values: Record<string, string>) => void;
}): import("react").JSX.Element;
/** A pass or booking with a tear-off stub. */
export declare function Ticket({ title, meta, fields, stub, code, }: {
    title: string;
    meta?: string;
    fields: {
        label: string;
        value: string;
    }[];
    stub: string;
    code: string;
}): import("react").JSX.Element;
/** A tilted paper label or a round stamp for a date, price or short note. */
export declare function Sticker({ children, variant, tilt, }: {
    children: Node;
    variant?: "label" | "stamp";
    tilt?: number;
}): import("react").JSX.Element;
/** Product specifications joined to their values by dotted leaders. */
export declare function SpecList({ label, items, }: {
    label?: string;
    items: {
        label: string;
        value: string;
    }[];
}): import("react").JSX.Element;
/** Terminal or code output in a window frame, with an optional status. */
export declare function CodeWindow({ title, lines, status, tone, }: {
    title: string;
    lines: string[];
    status?: string;
    tone?: "neutral" | "positive" | "negative";
}): import("react").JSX.Element;
/** Compare up to six series over ordered labels. A null value leaves a gap. */
export declare function LineChart({ label, labels, series, area, stacked, unit, table, }: {
    label: string;
    labels: string[];
    series: Series[];
    /** Fill under each line. */
    area?: boolean;
    /** Stack the series so the top edge is the total. Implies area. */
    stacked?: boolean;
    unit?: string;
    /** Text of the control that reveals the data table. */
    table?: string;
}): import("react").JSX.Element;
/** Compare series side by side, or stack them into totals. Handles negatives. */
export declare function BarChart({ label, labels, series, stacked, unit, table, }: {
    label: string;
    labels: string[];
    series: Series[];
    stacked?: boolean;
    unit?: string;
    table?: string;
}): import("react").JSX.Element;
/** Bars with one line over them, on one shared axis so the two stay comparable. */
export declare function ComboChart({ label, labels, bars, line, unit, table, }: {
    label: string;
    labels: string[];
    bars: Series;
    line: Series;
    unit?: string;
    table?: string;
}): import("react").JSX.Element;
/** Parts of a whole. Best with two to six parts; use BarList for more. */
export declare function DonutChart({ label, data, unit, total, }: {
    label: string;
    data: Datum[];
    unit?: string;
    total?: string;
}): import("react").JSX.Element;
/** A word-sized trend for table cells and sentences. */
export declare function SparkLine({ label, data }: {
    label: string;
    data: number[];
}): import("react").JSX.Element;
/** One bar split into labelled parts, with an optional marker on the same scale. */
export declare function CategoryBar({ label, data, marker, unit, }: {
    label: string;
    data: Datum[];
    marker?: {
        value: number;
        label: string;
    };
    unit?: string;
}): import("react").JSX.Element;
/** Completion of one task, for places too tight for a Progress bar. */
export declare function ProgressCircle({ label, value, children, }: {
    label: string;
    value: number;
    children?: Node;
}): import("react").JSX.Element;
/** Uptime or run history, one block per period. State is shown by height as well as colour. */
export declare function Tracker({ label, detail, blocks, }: {
    label: string;
    detail?: string;
    blocks: {
        label: string;
        state: "ok" | "warn" | "down" | "none";
    }[];
}): import("react").JSX.Element;
/** A working table: filter, sort, select and page through rows in the browser.
 *  Every row stays in the page, so use server paging beyond a few thousand. */
export declare function DataGrid({ caption, columns, rows, pageSize, selectable, filter, actions, onSelectionChange, }: {
    caption: string;
    columns: {
        title: string;
        numeric?: boolean;
    }[];
    /** `id` identifies the row; `cells` line up with the columns. */
    rows: {
        id: string;
        cells: (string | number)[];
    }[];
    pageSize?: number;
    selectable?: boolean;
    /** Label of the filter box. */
    filter?: string;
    /** Controls shown while rows are selected. */
    actions?: Node;
    onSelectionChange?: (ids: string[]) => void;
}): import("react").JSX.Element;
/** Joins related buttons, inputs or an ActionMenu into one control. */
export declare function ButtonGroup({ label, children }: Children & {
    label: string;
}): import("react").JSX.Element;
/** A button that stays on. Give `label` when the content is only an icon. */
export declare function Toggle({ children, label, defaultPressed, onChange, }: Children & {
    label?: string;
    defaultPressed?: boolean;
    onChange?: (on: boolean) => void;
}): import("react").JSX.Element;
/** Several independent on/off options. For exactly one choice use SegmentedControl. */
export declare function ToggleGroup({ label, options, defaultValue, onChange, }: {
    label: string;
    options: {
        value: string;
        icon?: Node;
    }[];
    defaultValue?: string[];
    onChange?: (on: string[]) => void;
}): import("react").JSX.Element;
/** One tab stop for a row of controls; arrow keys move inside it. */
export declare function Toolbar({ label, children }: Children & {
    label: string;
}): import("react").JSX.Element;
/** Pick any number of options, with an optional box that selects all of them. */
export declare function CheckboxGroup({ label, hint, options, name, all, defaultValue, onChange, }: {
    label: string;
    hint?: string;
    options: string[];
    name?: string;
    /** Label of the select-all box. Leave out to hide it. */
    all?: string;
    defaultValue?: string[];
    onChange?: (values: string[]) => void;
}): import("react").JSX.Element;
/** One choice from a few options that need a sentence each, such as plans or roles. */
export declare function RadioCards({ label, options, name, defaultValue, onChange, }: {
    label: string;
    options: {
        value: string;
        description?: string;
        meta?: Node;
        disabled?: boolean;
    }[];
    name?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
}): import("react").JSX.Element;
/** A field with a unit, prefix or button attached to it. */
export declare function InputGroup({ label, hint, error, before, after, ...props }: Props<"input"> & {
    label: string;
    hint?: string;
    error?: string;
    before?: Node;
    after?: Node;
}): import("react").JSX.Element;
/** A one-time code. It is a single input, so paste, SMS autofill and screen readers work. */
export declare function OtpField({ label, length, hint, error, name, defaultValue, onComplete, }: {
    label: string;
    length?: number;
    hint?: string;
    error?: string;
    name?: string;
    defaultValue?: string;
    onComplete?: (code: string) => void;
}): import("react").JSX.Element;
/** Password entry with a show and hide control. Set autoComplete to "new-password" on sign-up. */
export declare function PasswordField({ label, hint, error, show, hide, ...props }: Omit<Props<"input">, "type"> & {
    label: string;
    hint?: string;
    error?: string;
    show?: string;
    hide?: string;
}): import("react").JSX.Element;
/** Pick several values from a long list. The choices stay visible under the control. */
export declare function MultiSelect({ label, options, name, placeholder, filter, defaultValue, onChange, }: {
    label: string;
    options: string[];
    name?: string;
    placeholder?: string;
    filter?: string;
    defaultValue?: string[];
    onChange?: (values: string[]) => void;
}): import("react").JSX.Element;
/** Two dates typed in or picked on one calendar. The later date always becomes the end. */
export declare function DateRangePicker({ label, start: from, end: to, startLabel, endLabel, hint, onChange, }: {
    label: string;
    start?: string;
    end?: string;
    startLabel?: string;
    endLabel?: string;
    hint?: string;
    /** Called when both dates are valid and in order. */
    onChange?: (start: string, end: string) => void;
}): import("react").JSX.Element;
/** Light, dark or system. Sets data-theme on the closest .ul-kit and can remember the choice. */
export declare function ThemeSwitcher({ label, options, defaultValue, storageKey, onChange, }: {
    label?: string;
    /** Visible words for light, dark and system, in that order. */
    options?: [string, string, string];
    defaultValue?: "light" | "dark" | "system";
    /** localStorage key. Leave out to forget the choice on reload. */
    storageKey?: string;
    onChange?: (mode: "light" | "dark" | "system") => void;
}): import("react").JSX.Element;
/** Commands behind one button. For a list of page links use Menu. */
export declare function ActionMenu({ label, items, align, }: {
    label: string;
    items: MenuEntry[];
    align?: "start" | "end";
}): import("react").JSX.Element;
/** Right click, or the menu key, on an area. Offer the same commands somewhere visible too. */
export declare function ContextMenu({ label, items, children, }: Children & {
    label: string;
    items: MenuEntry[];
}): import("react").JSX.Element;
/** Desktop-style menus for editors. Left and right arrows move between menus. */
export declare function Menubar({ label, menus, }: {
    label: string;
    menus: {
        title: string;
        items: MenuEntry[];
    }[];
}): import("react").JSX.Element;
type Link = {
    title: string;
    href: string;
    description?: string;
};
/** Site navigation with panels of described links. Stacks into one list on small screens. */
export declare function NavigationMenu({ brand, label, items, children, }: {
    brand: Node;
    label?: string;
    items: (({
        links: Link[];
        title: string;
    } | {
        href: string;
        title: string;
        links?: undefined;
    }) & {
        current?: boolean;
    })[];
    /** Buttons or links at the far end. */
    children?: Node;
}): import("react").JSX.Element;
/** A preview behind a link. The link must lead to the same information. */
export declare function HoverCard({ href, text, align, children, }: Children & {
    href: string;
    text: string;
    align?: "start" | "end";
}): import("react").JSX.Element;
/** Confirm something that cannot be undone. Name the action on the button, not "OK". */
export declare function AlertDialog({ trigger, title, children, confirm, cancel, danger, onConfirm, }: Children & {
    trigger: string;
    title: string;
    confirm: string;
    cancel?: string;
    danger?: boolean;
    onConfirm?: () => void;
}): import("react").JSX.Element;
/** Waiting with no known length. Say what is happening; use Progress when you know how far along it is. */
export declare function Spinner({ label, hideLabel, }: {
    label: string;
    hideLabel?: boolean;
}): import("react").JSX.Element;
type Note = {
    title: string;
    body?: string;
    tone?: Tone;
    action?: string;
    onAction?: () => void;
};
/** Stacks short messages. Mount one per app, then from anywhere call
 *  document.dispatchEvent(new CustomEvent("ul-toast", { detail: { title: "Saved" } })). */
export declare function Toaster({ label, notes: initial, seconds, dismiss, }: {
    label?: string;
    notes?: Note[];
    /** Messages with an action, and negative ones, stay until dismissed. */
    seconds?: number;
    dismiss?: string;
}): import("react").JSX.Element;
/** A notice about the whole site or account, above the header. */
export declare function Banner({ children, tone, action, dismiss, onDismiss, }: Children & {
    tone?: Tone;
    action?: {
        text: string;
        href: string;
    };
    /** Label of the close button. Leave out when the notice must stay. */
    dismiss?: string;
    onDismiss?: () => void;
}): import("react").JSX.Element;
/** Lists every problem above a form and links to each field. Render it after a failed submit. */
export declare function ErrorSummary({ title, errors, focus, }: {
    title?: string;
    /** `field` is the id of the input to jump to. */
    errors: {
        field: string;
        message: string;
    }[];
    /** Move focus here when the list changes. Set it when showing the summary after a submit. */
    focus?: boolean;
}): import("react").JSX.Element | null;
/** A rule between groups, with an optional word in it. */
export declare function Separator({ label, vertical, }: {
    label?: string;
    vertical?: boolean;
}): import("react").JSX.Element;
/** A bounded region that scrolls, reachable by keyboard, with shadows where more content waits. */
export declare function ScrollArea({ label, height, children, }: Children & {
    label: string;
    height?: string;
}): import("react").JSX.Element;
/** Two panes with a divider that drags, or moves with the arrow keys. */
export declare function Resizable({ label, start, end, defaultSize, min, max, onChange, }: {
    /** What the divider changes, for example "Width of the file list". */
    label: string;
    start: Node;
    end: Node;
    /** Size of the first pane in percent. */
    defaultSize?: number;
    min?: number;
    max?: number;
    onChange?: (size: number) => void;
}): import("react").JSX.Element;
/** Holds space for an image, video or map so the page does not jump. */
export declare function AspectRatio({ ratio, children, }: Children & {
    ratio?: string;
}): import("react").JSX.Element;
/** A row that snaps as you swipe, with buttons for everyone else. It never moves on its own. */
export declare function Carousel({ label, slides, previous, next, }: {
    label: string;
    slides: Node[];
    previous?: string;
    next?: string;
}): import("react").JSX.Element;
/** Rows of things with an optional picture, detail and action: people, files, settings. */
export declare function ItemList({ label, items, }: {
    label: string;
    items: {
        title: string;
        description?: Node;
        href?: string;
        media?: Node;
        action?: Node;
    }[];
}): import("react").JSX.Element;
/** A keyboard shortcut, one cap per key. */
export declare function Kbd({ keys }: {
    keys: string[];
}): import("react").JSX.Element;
/** Code to read and copy. With `diff`, lines starting with + or - are marked. */
export declare function CodeBlock({ title, code, diff, highlight, copy, copied, }: {
    title: string;
    code: string;
    diff?: boolean;
    /** Line numbers to emphasise, starting at 1. */
    highlight?: number[];
    copy?: string;
    copied?: string;
}): import("react").JSX.Element;
/** Readable defaults for articles, Markdown output and model replies. */
export declare function Prose({ children }: Children): import("react").JSX.Element;
/** One turn in a conversation. `mine` puts it on the reader's side. */
export declare function Message({ from, mine, time, note, actions, children, }: Children & {
    from: string;
    mine?: boolean;
    time?: string;
    note?: string;
    actions?: Node;
}): import("react").JSX.Element;
/** Keeps the newest message in view while replies stream in, unless the reader scrolled up. */
export declare function Conversation({ label, height, latest, busy, footer, children, }: Children & {
    label: string;
    height?: string;
    latest?: string;
    /** Set while a reply is streaming, so screen readers wait for the full text. */
    busy?: boolean;
    /** Usually a PromptBox. */
    footer?: Node;
}): import("react").JSX.Element;
/** A file in a message or upload queue, with its state in words. */
export declare function Attachment({ name, detail, state, progress, href, preview, onRemove, }: {
    name: string;
    /** Size, type or the reason it failed. */
    detail?: string;
    state?: "ready" | "uploading" | "failed";
    progress?: number;
    href?: string;
    /** Image URL for a thumbnail. */
    preview?: string;
    onRemove?: () => void;
}): import("react").JSX.Element;
/** What an agent did, step by step. Steps with output open to show it. */
export declare function Trace({ label, steps, }: {
    label: string;
    steps: {
        title: string;
        state?: "done" | "running" | "failed";
        time?: string;
        output?: Node;
    }[];
}): import("react").JSX.Element;
/** A quiet line in a conversation: a date, a handover, or work in progress. */
export declare function Marker({ children, busy, }: Children & {
    busy?: boolean;
}): import("react").JSX.Element;
/** Asks one question at a time and lets people go back. */
export declare function Questionnaire({ label, questions, back, next, submit, required, onSubmit, }: {
    label: string;
    questions: {
        title: string;
        hint?: string;
        options: string[];
        multiple?: boolean;
        optional?: boolean;
    }[];
    back?: string;
    next?: string;
    submit?: string;
    required?: string;
    /** One list of chosen options per question. */
    onSubmit?: (answers: string[][]) => void;
}): import("react").JSX.Element;
/** An agent asks before it acts. Shows exactly what will run and what it touches. */
export declare function ApprovalCard({ title, request, effects, approve, deny, outcomes, children, onDecision, }: {
    title: string;
    /** The exact command, query or message. */
    request: string;
    /** Plain statements of what changes. */
    effects?: string[];
    approve?: string;
    deny?: string;
    outcomes?: [string, string];
    children?: Node;
    onDecision?: (allowed: boolean) => void;
}): import("react").JSX.Element;
/** Customer or partner marks. Use only names you have permission to show. */
export declare function LogoCloud({ title, logos, }: {
    title: string;
    logos: {
        name: string;
        mark?: Node;
        href?: string;
    }[];
}): import("react").JSX.Element;
/** Plans or products side by side. true and false become words as well as marks. */
export declare function Comparison({ caption, columns, groups, featured, yes, no, }: {
    caption: string;
    columns: {
        title: string;
        detail?: string;
        action?: Node;
    }[];
    groups: {
        title: string;
        rows: {
            label: string;
            values: (string | boolean)[];
        }[];
    }[];
    /** Index of the column to emphasise. */
    featured?: number;
    yes?: string;
    no?: string;
}): import("react").JSX.Element;
/** Real questions with full answers, and a way to ask one that is missing. */
export declare function Faq({ title, items, children, }: {
    title: string;
    items: {
        question: string;
        answer: Node;
    }[];
    /** Where to go when the answer is not here. */
    children?: Node;
}): import("react").JSX.Element;
/** People behind the work: photo or initials, role and one line. */
export declare function Team({ title, people, }: {
    title: string;
    people: {
        name: string;
        role: string;
        bio?: Node;
        photo?: string;
        href?: string;
    }[];
}): import("react").JSX.Element;
/** Several customer quotes. Use real words with a name and role you may publish. */
export declare function Testimonials({ title, quotes, }: {
    title: string;
    /** The first quote is set larger. */
    quotes: {
        quote: string;
        name: string;
        role: string;
    }[];
}): import("react").JSX.Element;
/** Services the product connects to, with what each connection does. */
export declare function Integrations({ title, description, items, }: {
    title: string;
    description?: Node;
    items: {
        name: string;
        does: string;
        href?: string;
        mark?: Node;
        status?: string;
    }[];
}): import("react").JSX.Element;
/** Text beside a picture, chart or live component. */
export declare function ContentSection({ title, media, flip, children, }: Children & {
    title: string;
    media: Node;
    flip?: boolean;
}): import("react").JSX.Element;
/** Name, email, topic and message. `onSubmit` may return a promise; a rejection keeps the text. */
export declare function ContactForm({ title, children, topics, submit, sent, failed, action, onSubmit, }: {
    title: string;
    /** Other ways to get in touch, and how long a reply takes. */
    children?: Node;
    topics?: string[];
    submit?: string;
    sent?: string;
    failed?: string;
    /** Form endpoint for use without JavaScript. */
    action?: string;
    onSubmit?: (data: FormData) => void | Promise<void>;
}): import("react").JSX.Element;
/** Log in, sign up or reset a password. Throw an Error from `onSubmit` to show its message. */
export declare function AuthForm({ mode, title, submit, description, providers, forgot, footer, action, onSubmit, }: {
    mode?: "login" | "signup" | "reset";
    title?: string;
    submit?: string;
    description?: Node;
    /** Other sign-in methods, each a link that starts its flow. */
    providers?: {
        text: string;
        href: string;
        mark?: Node;
    }[];
    /** Link to the reset page, shown in login mode. */
    forgot?: {
        text: string;
        href: string;
    };
    footer?: Node;
    action?: string;
    onSubmit?: (data: FormData) => void | Promise<void>;
}): import("react").JSX.Element;
/** A read-only month, Monday first. For a selectable date use DatePicker. */
export declare function Calendar({ month, events, }: {
    month: string;
    events?: {
        date: string;
        title: string;
        href: string;
    }[];
}): import("react").JSX.Element;
/** Linear interpolation across sorted finite observations. Whiskers show min and max. */
export declare function Distribution({ label, values, unit, }: {
    label: string;
    values: number[];
    unit?: string;
}): import("react").JSX.Element;
export declare function Fieldset({ legend, hint, disabled, children, }: {
    legend: string;
    hint?: string;
    disabled?: boolean;
    children: Node;
}): import("react").JSX.Element;
export declare function TimePicker({ minutes, ...props }: Omit<Props<"input">, "type" | "step"> & {
    label: string;
    hint?: string;
    error?: string;
    minutes?: number;
}): import("react").JSX.Element;
export declare function TaskList({ label, tasks, }: {
    label: string;
    tasks: {
        title: string;
        status: string;
        href?: string;
    }[];
}): import("react").JSX.Element;
export declare function LanguageSelector({ label, current, links, }: {
    label: string;
    current: string;
    links: {
        lang: string;
        text: string;
        href: string;
    }[];
}): import("react").JSX.Element;
export declare function InPageNavigation({ label, sections, }: {
    label: string;
    sections: {
        id: string;
        title: string;
    }[];
}): import("react").JSX.Element;
export declare function SkipLink({ target, children, }: {
    target: string;
    children: string;
}): import("react").JSX.Element;
export declare function SummaryBox({ title, points, }: {
    title: string;
    points: string[];
}): import("react").JSX.Element;
export declare function WarningText({ title, children }: Children & {
    title: string;
}): import("react").JSX.Element;
export declare function PhaseBanner({ phase, href, link, children, }: Children & {
    phase: string;
    href: string;
    link: string;
}): import("react").JSX.Element;
export declare function Feedback({ question, action, yes, no, }: {
    question: string;
    action: string;
    yes?: string;
    no?: string;
}): import("react").JSX.Element;
export declare function CookieBanner({ title, action, policy, children, }: Children & {
    title: string;
    action: string;
    policy: string;
}): import("react").JSX.Element;
export declare function PlanSwitcher({ monthly, annual, }: {
    monthly: Node;
    annual: Node;
}): import("react").JSX.Element;
export declare function FeatureSpotlight({ title, items, media, }: {
    title: string;
    items: {
        title: string;
        body: Node;
    }[];
    media?: Node;
}): import("react").JSX.Element;
export declare function CaseStudy({ category, title, href, link, children, }: Children & {
    category: string;
    title: string;
    href: string;
    link: string;
}): import("react").JSX.Element;
export declare function Newsletter({ title, action, description, }: {
    title: string;
    action: string;
    description: string;
}): import("react").JSX.Element;
export declare function Direction({ dir, lang, children, }: Children & {
    dir?: "ltr" | "rtl" | "auto";
    lang?: string;
}): import("react").JSX.Element;
export declare function Link({ href, children, back, newTab, }: {
    href: string;
    children: string;
    back?: boolean;
    newTab?: boolean;
}): import("react").JSX.Element;
declare const paths: {
    check: string;
    close: string;
    download: string;
    clock: string;
    location: string;
};
export declare function Icon({ name, label, }: {
    name: keyof typeof paths;
    label?: string;
}): import("react").JSX.Element;
export declare function IconList({ items }: {
    items: {
        icon: Node;
        text: Node;
    }[];
}): import("react").JSX.Element;
export declare function Identifier({ service, owner, href, policies, }: {
    service: string;
    owner: string;
    href: string;
    policies: {
        title: string;
        href: string;
    }[];
}): import("react").JSX.Element;
/** ASCII digits. Accept plain or grouped input; keep invalid text intact for correction. */
export declare function InputMask({ label, groups, name, required, defaultValue, }: {
    label: string;
    groups: number[];
    name?: string;
    required?: boolean;
    defaultValue?: string;
}): import("react").JSX.Element;
/** Navigation only. Not a history scrubber or a complete safety flow. */
export declare function ExitThisPage({ href, label, }: {
    href: string;
    label?: string;
}): import("react").JSX.Element;
export {};
