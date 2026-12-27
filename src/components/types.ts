import type { ReactNode as Node } from "react";
export type Children = { children: Node };
export type Tone = "neutral" | "positive" | "negative";
export type Datum = { label: string; value: number };
/** One line, area or bar series. Values line up with the chart's labels. */
export type Series = { name: string; values: (number | null)[] };
/** A menu entry, or "-" for a separator. */
export type MenuEntry =
  | "-"
  | {
      label: string;
      onSelect?: () => void;
      href?: string;
      shortcut?: string;
      checked?: boolean;
      disabled?: boolean;
      danger?: boolean;
    };
