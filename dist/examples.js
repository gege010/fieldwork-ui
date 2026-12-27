import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Accordion, Alert, Analytics, Avatar, AvatarGroup, Badge, BarList, Breadcrumbs, Button, CallToAction, Card, Checkbox, CodeWindow, ColumnChart, Combobox, CommandPalette, DataTable, DatePicker, DescriptionList, Dialog, Drawer, EmptyState, FeatureList, Field, FileUpload, Footer, Funnel, Gauge, Header, Heatmap, Hero, Leaderboard, LevelMeter, Menu, Metric, Pagination, Popover, Pricing, Progress, PromptBox, Quote, RadioGroup, Ruler, SearchBar, SearchList, SegmentedControl, Select, Sidebar, Skeleton, Slider, SpecList, StatCard, StatStrip, Stepper, Steps, Sticker, Switch, Tabs, Textarea, Ticket, Timeline, Toast, Tooltip, TrendChart } from "./index.js";
var stdin_default = [/* @__PURE__ */ jsx(Analytics, { label: "Resolved tickets", data: [{ label: "Monday", value: 18 }, { label: "Tuesday", value: 32 }, { label: "Wednesday", value: 28 }, { label: "Thursday", value: 44 }, { label: "Friday", value: 51 }] }), /* @__PURE__ */ jsx(TrendChart, { label: "Net changes \xB7 12 weeks", data: [3, 6, 4, -3, 8, 7, 12, 9, 13, 17, 14, 22] }), /* @__PURE__ */ jsx(Metric, { label: "Median response", value: "4m 12s", detail: "Over the last week" }), /* @__PURE__ */ jsx(StatCard, { label: "Active stations", value: "128", delta: "12% vs last week", trend: "up", data: [82, 90, 88, 97, 104, 111, 128], detail: "6 came online on Friday" }), /* @__PURE__ */ jsx(StatStrip, { items: [{ label: "Deals won", value: "141" }, { label: "Win rate", value: "20%" }, { label: "Average deal", value: "$14,748", detail: "Up from $13,900" }] }), /* @__PURE__ */ jsx(BarList, { items: [{ label: "Inbox", value: 74 }, { label: "Documentation", value: 52 }, { label: "API", value: 28 }] }), /* @__PURE__ */ jsx(ColumnChart, { label: "Daily sign-ups, last 3 weeks", variant: "dots", highlight: [7, 17], marker: { index: 13, text: "Best day: 96" }, data: [31, 38, 35, 42, 40, 36, 44, 52, 58, 55, 61, 66, 72, 96, 70, 74, 69, 63, 48, 45, 41].map((value, i) => ({ label: `Day ${i + 1}`, value })) }), /* @__PURE__ */ jsx(Funnel, { label: "Pipeline this quarter", stages: [{ label: "Leads", value: 711 }, { label: "Calls", value: 479 }, { label: "Demos", value: 327 }, { label: "Offers", value: 224 }, { label: "Won", value: 141 }] }), /* @__PURE__ */ jsx(Gauge, { label: "Quarter goal", value: 85, detail: "$2.07M of $2.44M" }), /* @__PURE__ */ jsx(Heatmap, { label: "Calls answered by hour", unit: " calls", rows: ["Mon", "Tue", "Wed", "Thu", "Fri"], columns: ["8", "9", "10", "11", "12", "13", "14", "15", "16", "17"], values: [[2, 4, 7, 5, 3, 2, 6, 8, 4, 1], [3, 6, 8, 9, 4, 3, 7, 9, 5, 2], [1, 5, 6, 7, 5, 2, 8, 10, 6, 2], [2, 3, 5, 6, 3, 1, 5, 7, 4, 1], [1, 2, 4, 4, 2, 1, 3, 4, 2, 0]] }), /* @__PURE__ */ jsx(Leaderboard, { label: "Top sellers this quarter", items: [{ name: "Ben Carver", value: "$467,981", trend: [4, 6, 5, 7, 8, 6, 9, 10] }, { name: "Nora Hadley", value: "$443,728", trend: [5, 5, 6, 6, 7, 8, 7, 9] }, { name: "Alice Kane", value: "$354,587", trend: [3, 4, 6, 5, 5, 6, 7, 6] }] }), /* @__PURE__ */ jsx(LevelMeter, { label: "Car battery", value: 57, projected: 90, detail: "Reaches 90% by 06:00 if charging starts at 23:00" }), /* @__PURE__ */ jsx(Ruler, { label: "One-hour lesson", total: 60, parts: [{ label: "Warm up", start: 0, end: 10 }, { label: "Worked example", start: 10, end: 25 }, { label: "Your turn", start: 25, end: 50 }, { label: "Recap", start: 50, end: 60 }] }), /* @__PURE__ */ jsx(DataTable, { caption: "Queue", columns: ["Team", "Open"], rows: [["Design", 18], ["Engineering", 7], ["Support", 31]] }), /* @__PURE__ */ jsx(Timeline, { events: [{ date: "09:40", title: "Review requested" }, { date: "10:15", title: "Merged into main" }] }), /* @__PURE__ */ jsx(DescriptionList, { items: [{ term: "Station", detail: "Ridge 4" }, { term: "Elevation", detail: "1,240 m" }, { term: "Last reading", detail: "Today, 06:10" }] }), /* @__PURE__ */ jsx(Button, { variant: "primary", children: "Save changes" }), /* @__PURE__ */ jsx(Field, { label: "Work email", type: "email", hint: "Used for sign-in only", placeholder: "you@example.org" }), /* @__PURE__ */ jsx(Textarea, { label: "Release notes", rows: 4 }), /* @__PURE__ */ jsx(Select, { label: "Time zone", options: ["Jakarta", "Singapore", "Tokyo"] }), /* @__PURE__ */ jsx(Checkbox, { label: "Send me the weekly digest" }), /* @__PURE__ */ jsx(RadioGroup, { label: "Delivery", options: ["Standard", "Express"] }), /* @__PURE__ */ jsx(Switch, { label: "Mute notifications" }), /* @__PURE__ */ jsx(SearchList, { label: "Find a section", items: ["Overview", "Changelog", "Reports", "Settings"] }), /* @__PURE__ */ jsx(SegmentedControl, { label: "Units", options: ["Metric", "Imperial"] }), /* @__PURE__ */ jsx(Slider, { label: "Search radius", unit: " km", min: 1, max: 50, defaultValue: 12 }), /* @__PURE__ */ jsx(Combobox, { label: "Station", placeholder: "Start typing a name", hint: "Use the arrow keys to move through matches", options: ["Ridge 4", "Ridge 7", "Creek bed", "North slope", "South saddle", "Weir gauge"] }), /* @__PURE__ */ jsx(DatePicker, { label: "Survey date", value: "2026-12-18" }), /* @__PURE__ */ jsx(FileUpload, { label: "Drop readings here or browse", hint: "CSV or XLSX, up to 10 MB each", accept: ".csv,.xlsx", multiple: true, files: [{ name: "ridge-4-december.csv", size: 48211 }, { name: "creek-bed-weir.xlsx", size: 1830400 }] }), /* @__PURE__ */ jsx(Stepper, { label: "Thermostat", unit: "\xB0C", defaultValue: 22, min: 10, max: 30, step: 0.5 }), /* @__PURE__ */ jsx(PromptBox, { label: "Describe the image", placeholder: "A lighthouse at dusk, painted in thick strokes", optionsLabel: "Finish", options: ["Paper", "Chrome", "Clay", "Felt"], submit: "Generate" }), /* @__PURE__ */ jsx(SearchBar, { label: "Find a room", fields: [{ label: "Where", placeholder: "Island or town" }, { label: "Dates", placeholder: "Add dates" }, { label: "Guests", placeholder: "2 adults" }] }), /* @__PURE__ */ jsx(Tabs, { label: "Report period", items: [{ title: "Week", body: "Monday to Sunday" }, { title: "Month", body: "First to last calendar day" }] }), /* @__PURE__ */ jsx(Breadcrumbs, { items: [{ title: "Library", href: "#" }, { title: "Navigation", href: "#Navigation" }] }), /* @__PURE__ */ jsx(Dialog, { title: "Delivery schedule", trigger: "View schedule", children: "Sent Mondays at 08:00." }), /* @__PURE__ */ jsxs(Drawer, { trigger: "Filter stations", title: "Filter stations", children: [
  /* @__PURE__ */ jsx(Checkbox, { label: "Only stations with alerts" }),
  /* @__PURE__ */ jsx(Checkbox, { label: "Include archived" })
] }), /* @__PURE__ */ jsxs(Popover, { label: "Display", title: "Display options", children: [
  /* @__PURE__ */ jsx(Switch, { label: "Show gridlines", defaultChecked: true }),
  /* @__PURE__ */ jsx(Switch, { label: "Smooth the trend" })
] }), /* @__PURE__ */ jsx(Tooltip, { tip: "Copies a link anyone on the team can open", children: /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "Copy link" }) }), /* @__PURE__ */ jsx(Accordion, { title: "Can I export my data?", children: "Open Reports and choose Export CSV." }), /* @__PURE__ */ jsx(Menu, { label: "Export", items: [{ title: "Download CSV", href: "#DataTable" }, { title: "Download PDF", href: "#Analytics" }] }), /* @__PURE__ */ jsx(Pagination, { page: 4, total: 12, href: (p) => `#page-${p}` }), /* @__PURE__ */ jsx(Steps, { label: "Survey setup", steps: ["Choose area", "Add stations", "Invite team", "Review"], current: 1 }), /* @__PURE__ */ jsx(Sidebar, { label: "Workspace", sections: [{ title: "Survey", items: [{ title: "Overview", href: "#overview", current: true }, { title: "Stations", href: "#stations", count: 24 }, { title: "Readings", href: "#readings", count: 1284 }] }, { title: "Team", items: [{ title: "People", href: "#people" }, { title: "Settings", href: "#settings" }] }] }), /* @__PURE__ */ jsx(CommandPalette, { label: "Search commands", groups: [{ title: "Reports", items: ["New report", "Export readings as CSV", "Share with the team"] }, { title: "Go to", items: ["Stations", "Readings", "Settings"] }] }), /* @__PURE__ */ jsx(Avatar, { name: "Mira Hart" }), /* @__PURE__ */ jsx(AvatarGroup, { label: "Field team", names: ["Ana Ruiz", "Tomas Berg", "Wen Li", "Kofi Mensah", "Ida Holm", "Ravi Nair"] }), /* @__PURE__ */ jsx(Badge, { tone: "positive", children: "Published" }), /* @__PURE__ */ jsx(Alert, { title: "Sync paused", tone: "negative", children: "Reconnect to continue." }), /* @__PURE__ */ jsx(Progress, { value: 62, label: "Uploading \xB7 62%" }), /* @__PURE__ */ jsx(EmptyState, { title: "No matching reports", children: "Try a wider date range." }), /* @__PURE__ */ jsx(Skeleton, { lines: 3, label: "Loading readings" }), /* @__PURE__ */ jsx(Toast, { title: "Export ready", tone: "positive", children: "Readings.csv is in your downloads." }), /* @__PURE__ */ jsxs("div", { className: "ul-grid", children: [
  /* @__PURE__ */ jsx(Card, { variant: "raised", title: "Ridge 4", meta: "Updated 09:40", description: "Soil moisture is back within range after the weekend rain.", footer: /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "Open station" }) }),
  /* @__PURE__ */ jsx(Card, { variant: "tint", title: "Creek bed", meta: "Needs review", description: "Two readings on Thursday look like sensor drift.", footer: /* @__PURE__ */ jsx(Button, { children: "Review readings" }) }),
  /* @__PURE__ */ jsx(Card, { variant: "outline", href: "#north-slope", title: "North slope", meta: "Archived", description: "Closed for the winter on 30 November." })
] }), /* @__PURE__ */ jsx(Ticket, { meta: "Night run club", title: "Riverside 10K", fields: [{ label: "Date", value: "Fri 16 May" }, { label: "Start", value: "21:30" }, { label: "Wave", value: "B" }], stub: "Bib", code: "0427" }), /* @__PURE__ */ jsxs("div", { className: "ul-row", style: { justifyContent: "start" }, children: [
  /* @__PURE__ */ jsx(Sticker, { children: "Free first lesson" }),
  /* @__PURE__ */ jsxs(Sticker, { variant: "stamp", tilt: 8, children: [
    /* @__PURE__ */ jsx("strong", { children: "16 May" }),
    /* @__PURE__ */ jsx("span", { children: "2027" })
  ] })
] }), /* @__PURE__ */ jsx(SpecList, { label: "Down jacket", items: [{ label: "Rated to", value: "-25 \xB0C" }, { label: "Fill", value: "800 goose down" }, { label: "Weight", value: "640 g" }, { label: "Shell", value: "Recycled nylon" }] }), /* @__PURE__ */ jsx(CodeWindow, { title: "checkout-api: test run", status: "Passed", tone: "positive", lines: ["$ npm test", "\u2713 214 tests passed", "\u2713 3 flaky tests repaired", "Done in 41s"] }), /* @__PURE__ */ jsxs(Header, { brand: "Folio", children: [
  /* @__PURE__ */ jsx("a", { href: "#Hero", children: "Overview" }),
  /* @__PURE__ */ jsx("a", { href: "#Pricing", children: "Plans" })
] }), /* @__PURE__ */ jsx(Hero, { title: "A quieter place for project notes.", description: "Folio keeps decisions beside the drafts that led to them.", children: /* @__PURE__ */ jsx("a", { href: "#FeatureList", children: "Explore the workflow" }) }), /* @__PURE__ */ jsx(FeatureList, { items: [{ title: "Collect", description: "Save research beside drafts." }, { title: "Review", description: "Resolve comments before publishing." }] }), /* @__PURE__ */ jsx(Pricing, { title: "Personal", price: "Free", features: ["One workspace", "Local exports"], children: /* @__PURE__ */ jsx("a", { href: "#Hero", children: "Review product" }) }), /* @__PURE__ */ jsx(Quote, { author: "Example attribution", children: "A useful draft records the reasons, not just the decision." }), /* @__PURE__ */ jsx(CallToAction, { title: "Plan your workspace", children: /* @__PURE__ */ jsx("a", { href: "#Pricing", children: "Compare plans" }) }), /* @__PURE__ */ jsx(Footer, { credit: "Folio", children: /* @__PURE__ */ jsx("a", { href: "#Header", children: "Back to top \u2191" }) }), /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(StatCard, { label: "Active stations", value: "128", delta: "12%", trend: "up", data: [82, 90, 88, 97, 104, 111, 128], detail: "6 came online on Friday" }),
  /* @__PURE__ */ jsx(StatCard, { label: "Readings today", value: "3,402", delta: "4%", trend: "up", data: [2900, 3100, 2980, 3220, 3150, 3300, 3402], detail: "Synced 4 minutes ago" }),
  /* @__PURE__ */ jsx(StatCard, { label: "Open alerts", value: "7", delta: "3", trend: "down", good: true, data: [14, 12, 13, 10, 9, 9, 7], detail: "2 need a site visit" }),
  /* @__PURE__ */ jsx("div", { className: "ul-card wide", children: /* @__PURE__ */ jsx("div", { className: "ul-card-body", children: /* @__PURE__ */ jsx(TrendChart, { label: "Soil moisture, last 12 weeks", data: [18, 22, 19, 24, 29, 27, 33, 31, 36, 40, 38, 44] }) }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx("h2", { children: "Field team" }),
    /* @__PURE__ */ jsxs("div", { className: "who", children: [
      /* @__PURE__ */ jsx(AvatarGroup, { label: "Field team", names: ["Ana Ruiz", "Tomas Berg", "Wen Li", "Kofi Mensah", "Ida Holm", "Ravi Nair"] }),
      /* @__PURE__ */ jsx(Badge, { tone: "positive", children: "On site" })
    ] }),
    /* @__PURE__ */ jsx(Progress, { label: "Survey complete", value: 68 }),
    /* @__PURE__ */ jsxs("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsx(Button, { children: "Plan a visit" }),
      /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "Message" })
    ] })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card half", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx("h2", { children: "New report" }),
    /* @__PURE__ */ jsx(Field, { label: "Report title", defaultValue: "December soil survey" }),
    /* @__PURE__ */ jsx(SegmentedControl, { label: "Range", name: "showcase-range", options: ["7 days", "30 days", "Season"] }),
    /* @__PURE__ */ jsx(Switch, { label: "Email me when it is ready", defaultChecked: true })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card half", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx("h2", { children: "Latest activity" }),
    /* @__PURE__ */ jsx(Toast, { title: "Export ready", tone: "positive", children: "Readings.csv is in your downloads." }),
    /* @__PURE__ */ jsx(Alert, { tone: "negative", title: "Ridge 7 is offline", children: "The gauge stopped reporting at 06:10." })
  ] }) })
] }), /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("div", { className: "ul-card wide", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsxs("div", { className: "who", children: [
      /* @__PURE__ */ jsxs("div", { className: "big", children: [
        /* @__PURE__ */ jsx("small", { children: "Closed this quarter" }),
        /* @__PURE__ */ jsx("strong", { children: "$2,079,420" })
      ] }),
      /* @__PURE__ */ jsx(StatStrip, { items: [{ label: "Deals won", value: "141" }, { label: "Win rate", value: "20%" }, { label: "Average deal", value: "$14,748" }] })
    ] }),
    /* @__PURE__ */ jsx(ColumnChart, { label: "Revenue by day", variant: "dots", highlight: [30, 47], marker: { index: 42, text: "Best day: $63,360" }, data: [12, 15, 11, 14, 18, 13, 16, 12, 17, 19, 14, 15, 18, 16, 13, 17, 20, 15, 18, 14, 16, 19, 17, 15, 18, 21, 16, 19, 17, 20, 24, 28, 22, 27, 31, 26, 29, 33, 27, 30, 35, 29, 38, 32, 30, 34, 31, 36, 22, 19, 24, 21].map((value, i) => ({ label: i < 48 ? "Day " + (i + 1) : "Forecast " + (i - 47), value })) })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsx("div", { className: "ul-card-body", children: /* @__PURE__ */ jsx(Gauge, { label: "Quarter goal", value: 85, detail: "$2.07M of $2.44M" }) }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsx("div", { className: "ul-card-body", children: /* @__PURE__ */ jsx(Funnel, { label: "Pipeline", stages: [{ label: "Leads", value: 711 }, { label: "Calls", value: 479 }, { label: "Demos", value: 327 }, { label: "Offers", value: 224 }, { label: "Won", value: 141 }] }) }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx("h2", { children: "Top sellers" }),
    /* @__PURE__ */ jsx(Leaderboard, { label: "Top sellers", items: [{ name: "Ben Carver", value: "$467,981", trend: [4, 6, 5, 7, 8, 6, 9, 10] }, { name: "Nora Hadley", value: "$443,728", trend: [5, 5, 6, 6, 7, 8, 7, 9] }, { name: "Alice Kane", value: "$354,587", trend: [3, 4, 6, 5, 5, 6, 7, 6] }, { name: "Marco Bellini", value: "$254,736", trend: [2, 3, 3, 4, 3, 5, 4, 5] }] })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsx("div", { className: "ul-card-body", children: /* @__PURE__ */ jsx(Heatmap, { label: "When buyers pick up", unit: " calls", rows: ["Mon", "Tue", "Wed", "Thu", "Fri"], columns: ["8", "10", "12", "14", "16"], values: [[2, 5, 3, 7, 4], [3, 8, 4, 9, 5], [1, 6, 5, 8, 3], [2, 4, 3, 6, 2], [1, 2, 2, 3, 1]] }) }) })
] }), /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx("h2", { children: "Power by room" }),
    /* @__PURE__ */ jsx(BarList, { items: [{ label: "Kitchen", value: 94 }, { label: "Living room", value: 27 }, { label: "Bedroom", value: 10 }, { label: "Office", value: 5 }] })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card wide", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsxs("div", { className: "who", children: [
      /* @__PURE__ */ jsx(StatStrip, { items: [{ label: "Used today", value: "27.9 kWh" }, { label: "Cost", value: "$5.45" }] }),
      /* @__PURE__ */ jsx(SegmentedControl, { label: "Scene", name: "showcase-scene", options: ["Evening", "Movie", "Sleep", "Away"] })
    ] }),
    /* @__PURE__ */ jsx(ColumnChart, { label: "Energy use by hour", highlight: [0, 19], marker: { index: 19, text: "Now, 19:40" }, data: [6, 5, 4, 4, 4, 5, 9, 12, 8, 6, 5, 7, 9, 8, 6, 7, 10, 14, 18, 16, 11, 9, 8, 7].map((value, i) => ({ label: String(i).padStart(2, "0") + ":00", value })) })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx(Stepper, { label: "Thermostat", unit: "\xB0C", defaultValue: 22, min: 10, max: 30, step: 0.5 }),
    /* @__PURE__ */ jsx(Switch, { label: "Hold this temperature", defaultChecked: true }),
    /* @__PURE__ */ jsx(Switch, { label: "Open the blinds at 07:00" })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx(LevelMeter, { label: "Car battery", value: 57, projected: 90, detail: "Reaches 90% by 06:00" }),
    /* @__PURE__ */ jsx(Button, { children: "Start charging" })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx("h2", { children: "At home" }),
    /* @__PURE__ */ jsx(AvatarGroup, { label: "At home", names: ["Ana Ruiz", "Tomas Berg", "Wen Li"] }),
    /* @__PURE__ */ jsx(Timeline, { events: [{ date: "19:12", title: "Front door locked" }, { date: "18:40", title: "Garage closed" }] })
  ] }) })
] }), /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("div", { className: "ul-card full launch", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsxs(Sticker, { variant: "stamp", tilt: 10, children: [
      /* @__PURE__ */ jsx("strong", { children: "Beta" }),
      /* @__PURE__ */ jsx("span", { children: "Free in 2027" })
    ] }),
    /* @__PURE__ */ jsx("h2", { className: "wordmark", children: "Brushwork" }),
    /* @__PURE__ */ jsx("p", { children: "Turn one line of text into a set of finished images." }),
    /* @__PURE__ */ jsx(PromptBox, { label: "Describe the image", placeholder: "A lighthouse at dusk, painted in thick strokes", optionsLabel: "Finish", options: ["Paper", "Chrome", "Clay", "Felt"], submit: "Generate" })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card half", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx("h2", { children: "Book a stay" }),
    /* @__PURE__ */ jsx(SearchBar, { label: "Find a room", fields: [{ label: "Where", placeholder: "Island or town" }, { label: "Dates", placeholder: "Add dates" }, { label: "Guests", placeholder: "2 adults" }] }),
    /* @__PURE__ */ jsx(Ticket, { meta: "Night run club", title: "Riverside 10K", fields: [{ label: "Date", value: "Fri 16 May" }, { label: "Start", value: "21:30" }, { label: "Wave", value: "B" }], stub: "Bib", code: "0427" })
  ] }) }),
  /* @__PURE__ */ jsx("div", { className: "ul-card half", children: /* @__PURE__ */ jsxs("div", { className: "ul-card-body", children: [
    /* @__PURE__ */ jsx("h2", { children: "Down jacket" }),
    /* @__PURE__ */ jsx(SpecList, { label: "Down jacket", items: [{ label: "Rated to", value: "-25 \xB0C" }, { label: "Fill", value: "800 goose down" }, { label: "Weight", value: "640 g" }] }),
    /* @__PURE__ */ jsx(CodeWindow, { title: "checkout-api: test run", status: "Passed", tone: "positive", lines: ["$ npm test", "214 tests passed", "3 flaky tests repaired", "Done in 41s"] })
  ] }) })
] })];
export {
  stdin_default as default
};
