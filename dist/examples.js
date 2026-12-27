import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Accordion, ActionMenu, Alert, AlertDialog, Analytics, ApprovalCard, AspectRatio, Attachment, AuthForm, Avatar, AvatarGroup, Badge, Banner, BarChart, BarList, Breadcrumbs, Button, ButtonGroup, Calendar, CallToAction, Card, Carousel, CaseStudy, CategoryBar, Checkbox, CheckboxGroup, CodeBlock, CodeWindow, ColumnChart, ComboChart, Combobox, CommandPalette, Comparison, ContactForm, ContentSection, ContextMenu, Conversation, CookieBanner, DataGrid, DataTable, DatePicker, DateRangePicker, DescriptionList, Dialog, Direction, Distribution, DonutChart, Drawer, EmptyState, ErrorSummary, ExitThisPage, Faq, FeatureList, FeatureSpotlight, Feedback, Field, Fieldset, FileUpload, Footer, Funnel, Gauge, Header, Heatmap, Hero, HoverCard, Icon, IconList, Identifier, InPageNavigation, InputGroup, InputMask, Integrations, ItemList, Kbd, LanguageSelector, Leaderboard, LevelMeter, LineChart, Link, LogoCloud, Marker, Menu, Menubar, Message, Metric, MultiSelect, NavigationMenu, Newsletter, OtpField, Pagination, PasswordField, PhaseBanner, PlanSwitcher, Popover, Pricing, Progress, ProgressCircle, PromptBox, Prose, Questionnaire, Quote, RadioCards, RadioGroup, Resizable, Ruler, ScrollArea, SearchBar, SearchList, SegmentedControl, Select, Separator, Sidebar, Skeleton, SkipLink, Slider, SparkLine, SpecList, Spinner, StatCard, StatStrip, Stepper, Steps, Sticker, SummaryBox, Switch, Tabs, TaskList, Team, Testimonials, Textarea, ThemeSwitcher, Ticket, TimePicker, Timeline, Toast, Toaster, Toggle, ToggleGroup, Toolbar, Tooltip, Trace, Tracker, TrendChart, WarningText } from "./index.js";
var stdin_default = [/* @__PURE__ */ jsx(Analytics, { label: "Resolved tickets", data: [{ label: "Monday", value: 18 }, { label: "Tuesday", value: 32 }, { label: "Wednesday", value: 28 }, { label: "Thursday", value: 44 }, { label: "Friday", value: 51 }] }), /* @__PURE__ */ jsx(TrendChart, { label: "Net changes \xB7 12 weeks", data: [3, 6, 4, -3, 8, 7, 12, 9, 13, 17, 14, 22] }), /* @__PURE__ */ jsx(Metric, { label: "Median response", value: "4m 12s", detail: "Over the last week" }), /* @__PURE__ */ jsx(StatCard, { label: "Active stations", value: "128", delta: "12% vs last week", trend: "up", data: [82, 90, 88, 97, 104, 111, 128], detail: "6 came online on Friday" }), /* @__PURE__ */ jsx(StatStrip, { items: [{ label: "Deals won", value: "141" }, { label: "Win rate", value: "20%" }, { label: "Average deal", value: "$14,748", detail: "Up from $13,900" }] }), /* @__PURE__ */ jsx(BarList, { items: [{ label: "Inbox", value: 74 }, { label: "Documentation", value: 52 }, { label: "API", value: 28 }] }), /* @__PURE__ */ jsx(ColumnChart, { label: "Daily sign-ups, last 3 weeks", variant: "dots", highlight: [7, 17], marker: { index: 13, text: "Best day: 96" }, data: [31, 38, 35, 42, 40, 36, 44, 52, 58, 55, 61, 66, 72, 96, 70, 74, 69, 63, 48, 45, 41].map((value, i) => ({ label: `Day ${i + 1}`, value })) }), /* @__PURE__ */ jsx(Funnel, { label: "Pipeline this quarter", stages: [{ label: "Leads", value: 711 }, { label: "Calls", value: 479 }, { label: "Demos", value: 327 }, { label: "Offers", value: 224 }, { label: "Won", value: 141 }] }), /* @__PURE__ */ jsx(Gauge, { label: "Quarter goal", value: 85, detail: "$2.07M of $2.44M" }), /* @__PURE__ */ jsx(Heatmap, { label: "Calls answered by hour", unit: " calls", rows: ["Mon", "Tue", "Wed", "Thu", "Fri"], columns: ["8", "9", "10", "11", "12", "13", "14", "15", "16", "17"], values: [[2, 4, 7, 5, 3, 2, 6, 8, 4, 1], [3, 6, 8, 9, 4, 3, 7, 9, 5, 2], [1, 5, 6, 7, 5, 2, 8, 10, 6, 2], [2, 3, 5, 6, 3, 1, 5, 7, 4, 1], [1, 2, 4, 4, 2, 1, 3, 4, 2, 0]] }), /* @__PURE__ */ jsx(Leaderboard, { label: "Top sellers this quarter", items: [{ name: "Ben Carver", value: "$467,981", trend: [4, 6, 5, 7, 8, 6, 9, 10] }, { name: "Nora Hadley", value: "$443,728", trend: [5, 5, 6, 6, 7, 8, 7, 9] }, { name: "Alice Kane", value: "$354,587", trend: [3, 4, 6, 5, 5, 6, 7, 6] }] }), /* @__PURE__ */ jsx(LevelMeter, { label: "Car battery", value: 57, projected: 90, detail: "Reaches 90% by 06:00 if charging starts at 23:00" }), /* @__PURE__ */ jsx(Ruler, { label: "One-hour lesson", total: 60, parts: [{ label: "Warm up", start: 0, end: 10 }, { label: "Worked example", start: 10, end: 25 }, { label: "Your turn", start: 25, end: 50 }, { label: "Recap", start: 50, end: 60 }] }), /* @__PURE__ */ jsx(DataTable, { caption: "Queue", columns: ["Team", "Open"], rows: [["Design", 18], ["Engineering", 7], ["Support", 31]] }), /* @__PURE__ */ jsx(Timeline, { events: [{ date: "09:40", title: "Review requested" }, { date: "10:15", title: "Merged into main" }] }), /* @__PURE__ */ jsx(DescriptionList, { items: [{ term: "Station", detail: "Ridge 4" }, { term: "Elevation", detail: "1,240 m" }, { term: "Last reading", detail: "Today, 06:10" }] }), /* @__PURE__ */ jsx(Button, { variant: "primary", children: "Save changes" }), /* @__PURE__ */ jsx(Field, { label: "Work email", type: "email", hint: "Used for sign-in only", placeholder: "you@example.org" }), /* @__PURE__ */ jsx(Textarea, { label: "Release notes", rows: 4, count: true, maxLength: 80 }), /* @__PURE__ */ jsx(Select, { label: "Time zone", options: ["Jakarta", "Singapore", "Tokyo"] }), /* @__PURE__ */ jsx(Checkbox, { label: "Send me the weekly digest" }), /* @__PURE__ */ jsx(RadioGroup, { label: "Delivery", options: ["Standard", "Express"] }), /* @__PURE__ */ jsx(Switch, { label: "Mute notifications" }), /* @__PURE__ */ jsx(SearchList, { label: "Find a section", items: ["Overview", "Changelog", "Reports", "Settings"] }), /* @__PURE__ */ jsx(SegmentedControl, { label: "Units", options: ["Metric", "Imperial"] }), /* @__PURE__ */ jsx(Slider, { label: "Search radius", unit: " km", min: 1, max: 50, defaultValue: 12 }), /* @__PURE__ */ jsx(Combobox, { label: "Station", placeholder: "Start typing a name", hint: "Use the arrow keys to move through matches", options: ["Ridge 4", "Ridge 7", "Creek bed", "North slope", "South saddle", "Weir gauge"] }), /* @__PURE__ */ jsx(DatePicker, { label: "Survey date", value: "2026-12-18" }), /* @__PURE__ */ jsx(FileUpload, { label: "Drop readings here or browse", hint: "CSV or XLSX, up to 10 MB each", accept: ".csv,.xlsx", multiple: true, files: [{ name: "ridge-4-december.csv", size: 48211 }, { name: "creek-bed-weir.xlsx", size: 1830400 }] }), /* @__PURE__ */ jsx(Stepper, { label: "Thermostat", unit: "\xB0C", defaultValue: 22, min: 10, max: 30, step: 0.5 }), /* @__PURE__ */ jsx(PromptBox, { label: "Describe the image", placeholder: "A lighthouse at dusk, painted in thick strokes", optionsLabel: "Finish", options: ["Paper", "Chrome", "Clay", "Felt"], submit: "Generate" }), /* @__PURE__ */ jsx(SearchBar, { label: "Find a room", fields: [{ label: "Where", placeholder: "Island or town" }, { label: "Dates", placeholder: "Add dates" }, { label: "Guests", placeholder: "2 adults" }] }), /* @__PURE__ */ jsx(Tabs, { label: "Report period", items: [{ title: "Week", body: "Monday to Sunday" }, { title: "Month", body: "First to last calendar day" }] }), /* @__PURE__ */ jsx(Breadcrumbs, { items: [{ title: "Library", href: "#" }, { title: "Navigation", href: "#Navigation" }] }), /* @__PURE__ */ jsx(Dialog, { title: "Delivery schedule", trigger: "View schedule", children: "Sent Mondays at 08:00." }), /* @__PURE__ */ jsxs(Drawer, { trigger: "Filter stations", title: "Filter stations", children: [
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
] }), /* @__PURE__ */ jsx(Hero, { title: "A quieter place for project notes.", description: "Folio keeps decisions beside the drafts that led to them.", children: /* @__PURE__ */ jsx("a", { href: "#FeatureList", children: "Explore the workflow" }) }), /* @__PURE__ */ jsx(FeatureList, { items: [{ title: "Collect", description: "Save research beside drafts." }, { title: "Review", description: "Resolve comments before publishing." }] }), /* @__PURE__ */ jsx(Pricing, { title: "Personal", price: "Free", features: ["One workspace", "Local exports"], children: /* @__PURE__ */ jsx("a", { href: "#Hero", children: "Review product" }) }), /* @__PURE__ */ jsx(Quote, { author: "Example attribution", children: "A useful draft records the reasons, not just the decision." }), /* @__PURE__ */ jsx(CallToAction, { title: "Plan your workspace", children: /* @__PURE__ */ jsx("a", { href: "#Pricing", children: "Compare plans" }) }), /* @__PURE__ */ jsx(Footer, { credit: "Folio", children: /* @__PURE__ */ jsx("a", { href: "#Header", children: "Back to top \u2191" }) }), /* @__PURE__ */ jsx(LineChart, { label: "Water level by station", unit: " cm", labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], series: [{ name: "Ridge 4", values: [42, 48, 61, 58, 44, 31] }, { name: "Creek bed", values: [30, 33, 45, null, 38, 27] }, { name: "North slope", values: [18, 22, 29, 34, 26, 19] }] }), /* @__PURE__ */ jsx(BarChart, { label: "Samples by lab", stacked: true, labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], series: [{ name: "On time", values: [82, 91, 88, 102, 97, 110] }, { name: "Late", values: [14, 9, 12, 7, 11, 6] }] }), /* @__PURE__ */ jsx(ComboChart, { label: "Visits against plan", labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], bars: { name: "Visits made", values: [34, 41, 38, 52, 47, 58] }, line: { name: "Planned", values: [40, 40, 45, 45, 50, 50] } }), /* @__PURE__ */ jsx(DonutChart, { label: "Readings by source", total: "Readings", data: [{ label: "Gauges", value: 1840 }, { label: "Drones", value: 920 }, { label: "Field notes", value: 410 }, { label: "Satellites", value: 232 }] }), /* @__PURE__ */ jsxs("p", { children: [
  "Battery at Ridge 4 ",
  /* @__PURE__ */ jsx(SparkLine, { label: "Battery at Ridge 4", data: [92, 90, 87, 88, 84, 79, 81, 76] }),
  " 76%"
] }), /* @__PURE__ */ jsx(CategoryBar, { label: "Storage by type", unit: " GB", marker: { label: "Used", value: 62 }, data: [{ label: "Photos", value: 38 }, { label: "Surveys", value: 24 }, { label: "Free", value: 58 }] }), /* @__PURE__ */ jsx(ProgressCircle, { label: "Spring survey", value: 68, children: "17 of 25 plots" }), /* @__PURE__ */ jsx(Tracker, { label: "Gateway uptime", detail: "2 incidents in 30 days", blocks: Array.from({ length: 30 }, (_, i) => ({ label: `${i + 1} Nov`, state: i === 11 ? "down" : i === 12 || i === 22 ? "warn" : i < 2 ? "none" : "ok" })) }), /* @__PURE__ */ jsx(DataGrid, { caption: "Stations", selectable: true, pageSize: 4, filter: "Filter stations", columns: [{ title: "Station" }, { title: "Region" }, { title: "Readings", numeric: true }], rows: [["Ridge 4", "North", 412], ["Creek bed", "East", 388], ["North slope", "North", 274], ["Mill weir", "South", 505], ["Old quarry", "East", 97], ["Harbour wall", "South", 633]].map((cells) => ({ id: String(cells[0]), cells })), actions: /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "Export" }) }), /* @__PURE__ */ jsx(ItemList, { label: "Crew", items: [{ title: "Ana Ruiz", description: "Leads the ridge survey", media: /* @__PURE__ */ jsx(Avatar, { name: "Ana Ruiz" }), action: /* @__PURE__ */ jsx(Badge, { tone: "positive", children: "On site" }) }, { title: "Tomas Berg", description: "Back on Thursday", media: /* @__PURE__ */ jsx(Avatar, { name: "Tomas Berg" }), action: /* @__PURE__ */ jsx(Badge, { children: "Away" }) }] }), /* @__PURE__ */ jsxs(ButtonGroup, { label: "Zoom", children: [
  /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "Zoom out" }),
  /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "100%" }),
  /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "Zoom in" })
] }), /* @__PURE__ */ jsx(Toggle, { defaultPressed: true, children: "Contour lines" }), /* @__PURE__ */ jsx(ToggleGroup, { label: "Map layers", options: [{ value: "Terrain" }, { value: "Rivers" }, { value: "Roads" }], defaultValue: ["Terrain"] }), /* @__PURE__ */ jsxs(Toolbar, { label: "Note tools", children: [
  /* @__PURE__ */ jsx(ToggleGroup, { label: "Text style", options: [{ value: "Bold" }, { value: "Italic" }] }),
  /* @__PURE__ */ jsx(Separator, { vertical: true }),
  /* @__PURE__ */ jsx(Button, { variant: "quiet", children: "Undo" }),
  /* @__PURE__ */ jsx(Button, { variant: "quiet", children: "Redo" })
] }), /* @__PURE__ */ jsx(CheckboxGroup, { label: "Send alerts for", all: "Everything", options: ["Low battery", "Lost signal", "High water"], defaultValue: ["Low battery"] }), /* @__PURE__ */ jsx(RadioCards, { label: "Sampling rate", defaultValue: "Hourly", options: [{ value: "Hourly", description: "Best for slow rivers. Battery lasts a year.", meta: "24 a day" }, { value: "Every 5 minutes", description: "For flood watch. Battery lasts six weeks.", meta: "288 a day" }] }), /* @__PURE__ */ jsx(InputGroup, { label: "Alert above", type: "number", defaultValue: "120", after: "cm", hint: "Measured from the river bed" }), /* @__PURE__ */ jsx(OtpField, { label: "Sign-in code", hint: "Sent to your phone", defaultValue: "402" }), /* @__PURE__ */ jsx(PasswordField, { label: "Password", hint: "At least 12 characters", autoComplete: "new-password" }), /* @__PURE__ */ jsx(MultiSelect, { label: "Stations in this report", options: ["Ridge 4", "Creek bed", "North slope", "Mill weir", "Old quarry", "Harbour wall"], defaultValue: ["Ridge 4", "Mill weir"] }), /* @__PURE__ */ jsx(DateRangePicker, { label: "Survey period", start: "2026-12-08", end: "2026-12-18" }), /* @__PURE__ */ jsx(ThemeSwitcher, { label: "Appearance", defaultValue: "light" }), /* @__PURE__ */ jsx(ActionMenu, { label: "Report actions", items: [{ label: "Rename", shortcut: "F2" }, { label: "Duplicate" }, { label: "Pin to top", checked: true }, "-", { label: "Move to archive", disabled: true }, { label: "Delete", danger: true }] }), /* @__PURE__ */ jsx(ContextMenu, { label: "Map area", items: [{ label: "Drop a pin" }, { label: "Measure from here" }, "-", { label: "Copy coordinates", shortcut: "Ctrl C" }], children: /* @__PURE__ */ jsx(EmptyState, { title: "Survey map", children: "Right click, or press the menu key, for map commands." }) }), /* @__PURE__ */ jsx(Menubar, { label: "Editor", menus: [{ title: "File", items: [{ label: "New note", shortcut: "Ctrl N" }, { label: "Export" }] }, { title: "Edit", items: [{ label: "Undo", shortcut: "Ctrl Z" }, { label: "Find" }] }, { title: "View", items: [{ label: "Gridlines", checked: true }, { label: "Full screen" }] }] }), /* @__PURE__ */ jsx(NavigationMenu, { brand: "Tarn", items: [{ title: "Product", links: [{ title: "Stations", href: "#Sidebar", description: "Watch every gauge in one place" }, { title: "Reports", href: "#DataTable", description: "Turn readings into a document" }] }, { title: "Pricing", href: "#Pricing", current: true }, { title: "Guides", href: "#Prose" }], children: /* @__PURE__ */ jsx("a", { href: "#AuthForm", children: "Log in" }) }), /* @__PURE__ */ jsxs("p", { children: [
  "Reported by ",
  /* @__PURE__ */ jsxs(HoverCard, { href: "#Team", text: "Ana Ruiz", children: [
    /* @__PURE__ */ jsx("strong", { children: "Ana Ruiz" }),
    /* @__PURE__ */ jsx("small", { children: "Survey lead, north region. Usually replies within a day." })
  ] }),
  " this morning."
] }), /* @__PURE__ */ jsx(AlertDialog, { trigger: "Delete station", title: "Delete Ridge 4?", confirm: "Delete station", children: "Its 412 readings are removed for everyone. This cannot be undone." }), /* @__PURE__ */ jsx(Resizable, { label: "Width of the station list", defaultSize: 38, start: /* @__PURE__ */ jsx(ItemList, { label: "Stations", items: [{ title: "Ridge 4" }, { title: "Creek bed" }] }), end: /* @__PURE__ */ jsx(DescriptionList, { items: [{ term: "Station", detail: "Ridge 4" }, { term: "Last reading", detail: "42 cm" }] }) }), /* @__PURE__ */ jsx(Separator, { label: "or" }), /* @__PURE__ */ jsx(ScrollArea, { label: "Change log", height: "10rem", children: /* @__PURE__ */ jsx(Timeline, { events: [{ date: "18 Dec", title: "Added flood alerts" }, { date: "11 Dec", title: "Faster map tiles" }, { date: "4 Dec", title: "Export to CSV" }, { date: "27 Nov", title: "Shared reports" }, { date: "20 Nov", title: "Offline notes" }] }) }), /* @__PURE__ */ jsx(AspectRatio, { ratio: "21 / 9", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 210 90", preserveAspectRatio: "xMidYMid slice", role: "img", "aria-label": "Contour map of a ridge", fill: "none", stroke: "currentColor", children: [8, 18, 28, 38, 48, 58].map((r) => /* @__PURE__ */ jsx("ellipse", { cx: "120", cy: "48", rx: r * 2, ry: r, opacity: "0.4" }, r)) }) }), /* @__PURE__ */ jsx(Carousel, { label: "Recent surveys", slides: ["Ridge 4", "Creek bed", "North slope", "Mill weir", "Old quarry"].map((title, i) => /* @__PURE__ */ jsxs(Card, { title, children: [
  [42, 30, 18, 55, 12][i],
  " cm at the last reading"
] }, title)) }), /* @__PURE__ */ jsx(Spinner, { label: "Reading the gauge" }), /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx(Button, { variant: "secondary", onClick: () => document.dispatchEvent(new CustomEvent("ul-toast", { detail: { title: "Report saved", body: "Find it under Reports." } })), children: "Save report" }),
  /* @__PURE__ */ jsx(Toaster, {})
] }), /* @__PURE__ */ jsx(Banner, { dismiss: "Dismiss", action: { text: "See the schedule", href: "#Timeline" }, children: "Maps are read-only on Sunday from 02:00 to 04:00." }), /* @__PURE__ */ jsx(ErrorSummary, { errors: [{ field: "station-name", message: "Enter a station name" }, { field: "station-depth", message: "Depth must be a number" }] }), /* @__PURE__ */ jsxs("p", { children: [
  "Press ",
  /* @__PURE__ */ jsx(Kbd, { keys: ["Ctrl", "K"] }),
  " to search."
] }), /* @__PURE__ */ jsx(CodeBlock, { title: "alerts.json", diff: true, code: '{\n-  "limit": 100,\n+  "limit": 120,\n   "unit": "cm"\n}' }), /* @__PURE__ */ jsxs(Prose, { children: [
  /* @__PURE__ */ jsx("h2", { children: "Reading a gauge" }),
  /* @__PURE__ */ jsxs("p", { children: [
    "Stand level with the water and read the ",
    /* @__PURE__ */ jsx("strong", { children: "bottom of the curve" }),
    ", not the edge."
  ] }),
  /* @__PURE__ */ jsxs("ol", { children: [
    /* @__PURE__ */ jsx("li", { children: "Wait for the surface to settle." }),
    /* @__PURE__ */ jsx("li", { children: "Take three readings." }),
    /* @__PURE__ */ jsx("li", { children: "Note the middle one." })
  ] }),
  /* @__PURE__ */ jsx("blockquote", { children: /* @__PURE__ */ jsx("p", { children: "In a flood, stay on the bank and use the camera." }) })
] }), /* @__PURE__ */ jsx(Message, { from: "Assistant", time: "09:41", note: "Based on 412 readings", children: /* @__PURE__ */ jsx("p", { children: "Ridge 4 rose 14 cm overnight. That is within its usual range for December." }) }), /* @__PURE__ */ jsxs(Conversation, { label: "Survey assistant", height: "16rem", footer: /* @__PURE__ */ jsx(PromptBox, { label: "Ask about your stations", placeholder: "Which stations need a visit?", submit: "Send" }), children: [
  /* @__PURE__ */ jsx(Marker, { children: "Today" }),
  /* @__PURE__ */ jsx(Message, { from: "You", mine: true, children: /* @__PURE__ */ jsx("p", { children: "Which stations need a visit this week?" }) }),
  /* @__PURE__ */ jsx(Message, { from: "Assistant", children: /* @__PURE__ */ jsx("p", { children: "Two of them. Ridge 7 stopped reporting at 06:10, and the battery at Old quarry is at 9%." }) })
] }), /* @__PURE__ */ jsxs("div", { className: "ul-stack", children: [
  /* @__PURE__ */ jsx(Attachment, { name: "weir-photos.zip", state: "uploading", progress: 64, detail: "18 of 28 MB" }),
  /* @__PURE__ */ jsx(Attachment, { name: "readings.csv", detail: "42 KB" }),
  /* @__PURE__ */ jsx(Attachment, { name: "map.tiff", state: "failed", detail: "Larger than the 50 MB limit" })
] }), /* @__PURE__ */ jsx(Trace, { label: "How this was answered", steps: [{ title: "Read station list", time: "0.4 s" }, { title: "Queried readings", time: "1.2 s", output: /* @__PURE__ */ jsx("pre", { children: "412 rows, 1 Dec to 18 Dec" }) }, { title: "Checked the weather feed", state: "failed", time: "5.0 s", output: "The feed timed out, so rainfall is missing." }, { title: "Writing the summary", state: "running" }] }), /* @__PURE__ */ jsxs("div", { className: "ul-stack", children: [
  /* @__PURE__ */ jsx(Marker, { children: "Ana joined" }),
  /* @__PURE__ */ jsx(Marker, { busy: true, children: "Comparing 12 stations" })
] }), /* @__PURE__ */ jsx(Questionnaire, { label: "Set up alerts", questions: [{ title: "What should we watch?", options: ["Water level", "Battery", "Signal"], multiple: true }, { title: "How should we reach you?", options: ["Email", "Text message"] }] }), /* @__PURE__ */ jsx(ApprovalCard, { title: "Delete 3 old exports?", request: "rm exports/2023-*.csv", effects: ["Removes 3 files, 48 MB", "Cannot be undone"], children: /* @__PURE__ */ jsx("p", { children: "The assistant wants to free space before the new export." }) }), /* @__PURE__ */ jsx(LogoCloud, { title: "Used by river teams at", logos: [{ name: "Tarn Trust" }, { name: "Lowland Water" }, { name: "Fell & Co" }, { name: "Harbour Board" }] }), /* @__PURE__ */ jsx(Comparison, { caption: "Compare plans", featured: 1, columns: [{ title: "Solo", detail: "Free" }, { title: "Team", detail: "$24 a month" }], groups: [{ title: "Stations", rows: [{ label: "Connected gauges", values: ["3", "Unlimited"] }, { label: "Flood alerts", values: [true, true] }] }, { title: "Sharing", rows: [{ label: "Shared reports", values: [false, true] }, { label: "History", values: ["30 days", "5 years"] }] }] }), /* @__PURE__ */ jsx(Faq, { title: "Questions before you start", items: [{ question: "Which gauges work?", answer: "Any gauge that sends readings by SMS, LoRa or CSV." }, { question: "Can I leave with my data?", answer: "Yes. Export everything as CSV at any time." }], children: /* @__PURE__ */ jsxs("p", { children: [
  "Not here? ",
  /* @__PURE__ */ jsx("a", { href: "#ContactForm", children: "Ask us" }),
  "."
] }) }), /* @__PURE__ */ jsx(Team, { title: "Who runs Tarn", people: [{ name: "Ana Ruiz", role: "Survey lead", bio: "Fifteen years on northern rivers." }, { name: "Wen Li", role: "Hardware", bio: "Builds gauges that survive winter." }] }), /* @__PURE__ */ jsx(Testimonials, { title: "From the field", quotes: [{ quote: "We used to drive two hours to read a gauge. Now we go when something is wrong.", name: "Kofi Mensah", role: "Lowland Water" }, { quote: "The export is exactly what our auditor asked for.", name: "Ida Holm", role: "Tarn Trust" }, { quote: "Alerts reach the whole crew, not just me.", name: "Ravi Nair", role: "Harbour Board" }] }), /* @__PURE__ */ jsx(Integrations, { title: "Works with your tools", description: "Connect once and readings flow both ways.", items: [{ name: "Sheets", does: "Adds each reading as a row" }, { name: "Calendar", does: "Books site visits" }, { name: "Webhooks", does: "Sends alerts anywhere", status: "Beta" }] }), /* @__PURE__ */ jsx(ContentSection, { title: "See the flood before it arrives", media: /* @__PURE__ */ jsx(TrendChart, { label: "Upstream level, last 12 hours", data: [22, 22, 23, 25, 28, 33, 41, 52, 60, 66, 69, 70] }), children: /* @__PURE__ */ jsx("p", { children: "Upstream gauges report first. Tarn compares them with past floods and warns the stations below." }) }), /* @__PURE__ */ jsx(ContactForm, { title: "Talk to us", topics: ["Sales", "Support"], children: /* @__PURE__ */ jsx("p", { children: "We answer within one working day." }) }), /* @__PURE__ */ jsx(AuthForm, { forgot: { text: "Forgot your password?", href: "#AuthForm" }, providers: [{ text: "Continue with single sign-on", href: "#AuthForm" }] }), /* @__PURE__ */ jsx(Calendar, { month: "2028-02", events: [{ date: "2028-02-29", title: "Review notes", href: "#TaskList" }] }), /* @__PURE__ */ jsx(Distribution, { label: "Resolution time", unit: " min", values: [4, 8, 10, 11, 17, 21, 36] }), /* @__PURE__ */ jsxs(Fieldset, { legend: "Arrival", children: [
  /* @__PURE__ */ jsx(Field, { label: "Day", type: "date" }),
  /* @__PURE__ */ jsx(TimePicker, { label: "Time" })
] }), /* @__PURE__ */ jsx(TimePicker, { label: "Start time", min: "09:00", max: "17:00", minutes: 15, defaultValue: "09:30" }), /* @__PURE__ */ jsx(TaskList, { label: "Field report", tasks: [{ title: "Visit date", status: "Done", href: "#Calendar" }, { title: "Notes", status: "In progress", href: "#Textarea" }, { title: "Sign off", status: "Locked" }] }), /* @__PURE__ */ jsx(LanguageSelector, { label: "Language", current: "en", links: [{ lang: "en", text: "English", href: "?lang=en" }, { lang: "id", text: "Bahasa Indonesia", href: "?lang=id" }, { lang: "ar", text: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629", href: "?lang=ar" }] }), /* @__PURE__ */ jsx(InPageNavigation, { label: "On this page", sections: [{ id: "Fieldset", title: "Arrival" }, { id: "Calendar", title: "Schedule" }] }), /* @__PURE__ */ jsx(SkipLink, { target: "TaskList", children: "Skip to tasks" }), /* @__PURE__ */ jsx(SummaryBox, { title: "Before your visit", points: ["Bring a photo ID.", "Arrive ten minutes early."] }), /* @__PURE__ */ jsx(WarningText, { title: "Permanent change", children: "Archived keys cannot be restored." }), /* @__PURE__ */ jsx(PhaseBanner, { phase: "Beta", href: "#ContactForm", link: "Give feedback", children: "This service is being tested." }), /* @__PURE__ */ jsx(Feedback, { question: "Was this guide useful?", action: "/feedback" }), /* @__PURE__ */ jsx(CookieBanner, { title: "Analytics cookies", action: "/consent", policy: "/privacy", children: "Optional analytics help us improve search." }), /* @__PURE__ */ jsx(PlanSwitcher, { monthly: /* @__PURE__ */ jsxs(Pricing, { title: "Team", price: "$10 monthly", features: ["Cancel monthly"], children: [
  " ",
  /* @__PURE__ */ jsx("a", { href: "#Comparison", children: "Compare plans" })
] }), annual: /* @__PURE__ */ jsxs(Pricing, { title: "Team", price: "$96 annually", features: ["One invoice per year"], children: [
  " ",
  /* @__PURE__ */ jsx("a", { href: "#Comparison", children: "Compare plans" })
] }) }), /* @__PURE__ */ jsx(FeatureSpotlight, { title: "Survey toolkit", items: [{ title: "Capture", body: "Save a draft offline." }, { title: "Share", body: "Publish a read-only link." }] }), /* @__PURE__ */ jsx(CaseStudy, { category: "Field notes", title: "Mapping river access", href: "#Timeline", link: "Read the timeline", children: "How a volunteer crew documented the east bank." }), /* @__PURE__ */ jsx(Newsletter, { title: "Field letters", action: "/subscribe", description: "One research note each month. Unsubscribe any time." }), /* @__PURE__ */ jsxs(Direction, { dir: "rtl", lang: "ar", children: [
  "\u0645\u0648\u0639\u062F \u0627\u0644\u0632\u064A\u0627\u0631\u0629 ",
  /* @__PURE__ */ jsx("bdi", { children: "09:30" })
] }), /* @__PURE__ */ jsx(Link, { href: "#TaskList", back: true, children: "Return to tasks" }), /* @__PURE__ */ jsx(Icon, { name: "check", label: "Completed" }), /* @__PURE__ */ jsx(IconList, { items: [{ icon: /* @__PURE__ */ jsx(Icon, { name: "location" }), text: "North entrance" }, { icon: /* @__PURE__ */ jsx(Icon, { name: "clock" }), text: "Doors open at 09:00" }] }), /* @__PURE__ */ jsx(Identifier, { service: "Trail register", owner: "Parks team", href: "#Team", policies: [{ title: "Terms", href: "#Prose" }, { title: "Support", href: "#ContactForm" }] }), /* @__PURE__ */ jsx(InputMask, { label: "Booking reference", groups: [3, 3, 2], name: "booking" }), /* @__PURE__ */ jsx(ExitThisPage, { href: "https://example.org/" }), /* @__PURE__ */ jsxs(Fragment, { children: [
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
] }), /* @__PURE__ */ jsxs("div", { className: "ul-shell", children: [
  /* @__PURE__ */ jsx(Sidebar, { label: "Tarn", sections: [{ title: "Monitor", items: [{ title: "Overview", href: "#overview", current: true }, { title: "Stations", href: "#stations" }, { title: "Alerts", href: "#alerts" }] }, { title: "Account", items: [{ title: "Settings", href: "#settings" }] }] }),
  /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
    /* @__PURE__ */ jsxs("div", { className: "ul-row", children: [
      /* @__PURE__ */ jsx("h1", { children: "Overview" }),
      /* @__PURE__ */ jsxs(ButtonGroup, { label: "Report", children: [
        /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "Export" }),
        /* @__PURE__ */ jsx(Button, { children: "New report" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "ul-grid", children: [
      /* @__PURE__ */ jsx(StatCard, { label: "Active stations", value: "128", delta: "12%", trend: "up", data: [82, 90, 88, 97, 104, 111, 128] }),
      /* @__PURE__ */ jsx(StatCard, { label: "Readings today", value: "3,402", delta: "4%", trend: "up", data: [2900, 3100, 2980, 3220, 3150, 3300, 3402] }),
      /* @__PURE__ */ jsx(StatCard, { label: "Open alerts", value: "7", delta: "3", trend: "down", good: true, data: [14, 12, 13, 10, 9, 9, 7] })
    ] }),
    /* @__PURE__ */ jsx(LineChart, { label: "Water level by station", unit: " cm", area: true, labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], series: [{ name: "Ridge 4", values: [42, 48, 61, 58, 44, 31, 35] }, { name: "Creek bed", values: [30, 33, 45, 41, 38, 27, 25] }] }),
    /* @__PURE__ */ jsx(Tracker, { label: "Gateway uptime", detail: "1 incident in 14 days", blocks: Array.from({ length: 14 }, (_, i) => ({ label: `${i + 5} Dec`, state: i === 6 ? "down" : "ok" })) }),
    /* @__PURE__ */ jsx(DataGrid, { caption: "Stations", selectable: true, pageSize: 5, filter: "Filter stations", columns: [{ title: "Station" }, { title: "Region" }, { title: "Readings", numeric: true }], rows: [["Ridge 4", "North", 412], ["Creek bed", "East", 388], ["North slope", "North", 274], ["Mill weir", "South", 505], ["Old quarry", "East", 97], ["Harbour wall", "South", 633]].map((cells) => ({ id: String(cells[0]), cells })), actions: /* @__PURE__ */ jsx(Button, { variant: "secondary", children: "Export selected" }) })
  ] })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", "data-width": "narrow", children: [
  /* @__PURE__ */ jsx(Breadcrumbs, { items: [{ title: "Overview", href: "#overview" }, { title: "Settings", href: "#settings" }] }),
  /* @__PURE__ */ jsx("h1", { children: "Settings" }),
  /* @__PURE__ */ jsx("h2", { children: "Profile" }),
  /* @__PURE__ */ jsx(Field, { label: "Name", defaultValue: "Ana Ruiz", autoComplete: "name" }),
  /* @__PURE__ */ jsx(InputGroup, { label: "Public page", before: "tarn.example/", defaultValue: "ana-ruiz", hint: "Letters, numbers and hyphens" }),
  /* @__PURE__ */ jsx(Textarea, { label: "About", maxLength: 160, count: true, defaultValue: "Survey lead, north region." }),
  /* @__PURE__ */ jsx(Separator, {}),
  /* @__PURE__ */ jsx("h2", { children: "Alerts" }),
  /* @__PURE__ */ jsx(CheckboxGroup, { label: "Send alerts for", all: "Everything", options: ["Low battery", "Lost signal", "High water"], defaultValue: ["Lost signal", "High water"] }),
  /* @__PURE__ */ jsx(RadioCards, { label: "How often", defaultValue: "Right away", options: [{ value: "Right away", description: "One message per alert." }, { value: "Daily summary", description: "Everything at 07:00." }] }),
  /* @__PURE__ */ jsx(ThemeSwitcher, { label: "Appearance", storageKey: "theme" }),
  /* @__PURE__ */ jsx("div", { className: "ul-row", children: /* @__PURE__ */ jsx(Button, { children: "Save changes" }) }),
  /* @__PURE__ */ jsx(Separator, {}),
  /* @__PURE__ */ jsx("h2", { children: "Delete account" }),
  /* @__PURE__ */ jsx("p", { children: "Reports you shared stay available to your team." }),
  /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(AlertDialog, { trigger: "Delete account", title: "Delete your account?", confirm: "Delete account", children: "You lose access right away. This cannot be undone." }) })
] }), /* @__PURE__ */ jsx("main", { className: "ul-page", "data-width": "form", children: /* @__PURE__ */ jsx(AuthForm, { title: "Log in to Tarn", forgot: { text: "Forgot your password?", href: "#reset" }, providers: [{ text: "Continue with single sign-on", href: "#sso" }], footer: /* @__PURE__ */ jsxs(Fragment, { children: [
  "New here? ",
  /* @__PURE__ */ jsx("a", { href: "#sign-up", children: "Create an account" })
] }) }) }), /* @__PURE__ */ jsxs("div", { children: [
  /* @__PURE__ */ jsx(Banner, { action: { text: "Read the notes", href: "#notes" }, children: "Flood alerts now work offline." }),
  /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
    /* @__PURE__ */ jsx(NavigationMenu, { brand: "Tarn", items: [{ title: "Product", links: [{ title: "Stations", href: "#stations", description: "Watch every gauge in one place" }, { title: "Reports", href: "#reports", description: "Turn readings into a document" }] }, { title: "Pricing", href: "#pricing" }, { title: "Questions", href: "#questions" }], children: /* @__PURE__ */ jsx("a", { href: "#sign-in", children: "Log in" }) }),
    /* @__PURE__ */ jsx(Hero, { title: "Know the river before it moves", description: "Tarn reads your gauges, spots what is unusual and tells the right crew.", children: /* @__PURE__ */ jsx("a", { href: "#sign-in", children: "Connect a gauge" }) }),
    /* @__PURE__ */ jsx(LogoCloud, { title: "Used by river teams at", logos: [{ name: "Tarn Trust" }, { name: "Lowland Water" }, { name: "Harbour Board" }] }),
    /* @__PURE__ */ jsx(ContentSection, { title: "See the flood before it arrives", media: /* @__PURE__ */ jsx(LineChart, { label: "Upstream and town level", unit: " cm", area: true, labels: ["00", "03", "06", "09", "12", "15", "18"], series: [{ name: "Upstream", values: [22, 28, 46, 66, 70, 58, 41] }, { name: "Town", values: [18, 18, 20, 29, 44, 60, 55] }] }), children: /* @__PURE__ */ jsx("p", { children: "Upstream gauges report first. Tarn compares them with past floods and warns the stations below." }) }),
    /* @__PURE__ */ jsx(Integrations, { title: "Works with your tools", items: [{ name: "Sheets", does: "Adds each reading as a row" }, { name: "Calendar", does: "Books site visits" }, { name: "Webhooks", does: "Sends alerts anywhere" }] }),
    /* @__PURE__ */ jsx(Testimonials, { title: "From the field", quotes: [{ quote: "We used to drive two hours to read a gauge. Now we go when something is wrong.", name: "Kofi Mensah", role: "Lowland Water" }, { quote: "The export is exactly what our auditor asked for.", name: "Ida Holm", role: "Tarn Trust" }] }),
    /* @__PURE__ */ jsx(Comparison, { caption: "Compare plans", featured: 1, columns: [{ title: "Solo", detail: "Free" }, { title: "Team", detail: "$24 a month" }], groups: [{ title: "Stations", rows: [{ label: "Connected gauges", values: ["3", "Unlimited"] }, { label: "Shared reports", values: [false, true] }] }] }),
    /* @__PURE__ */ jsx(Faq, { title: "Questions before you start", items: [{ question: "Which gauges work?", answer: "Any gauge that sends readings by SMS, LoRa or CSV." }, { question: "Can I leave with my data?", answer: "Yes. Export everything as CSV at any time." }] }),
    /* @__PURE__ */ jsx(ContactForm, { title: "Talk to us", topics: ["Sales", "Support"], children: /* @__PURE__ */ jsx("p", { children: "We answer within one working day." }) })
  ] })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", "data-width": "narrow", children: [
  /* @__PURE__ */ jsx("h1", { children: "Survey assistant" }),
  /* @__PURE__ */ jsxs(Conversation, { label: "Survey assistant", height: "34rem", footer: /* @__PURE__ */ jsx(PromptBox, { label: "Ask about your stations", placeholder: "Which stations need a visit?", submit: "Send" }), children: [
    /* @__PURE__ */ jsx(Marker, { children: "Today" }),
    /* @__PURE__ */ jsxs(Message, { from: "You", mine: true, children: [
      /* @__PURE__ */ jsx("p", { children: "Clear out old exports and tell me which stations need a visit." }),
      /* @__PURE__ */ jsx(Attachment, { name: "stations.csv", detail: "12 KB" })
    ] }),
    /* @__PURE__ */ jsx(Trace, { label: "Steps", steps: [{ title: "Read station list", time: "0.4 s" }, { title: "Queried readings", time: "1.2 s", output: /* @__PURE__ */ jsx("pre", { children: "412 rows, 1 Dec to 18 Dec" }) }] }),
    /* @__PURE__ */ jsx(Message, { from: "Assistant", note: "Based on 412 readings", actions: /* @__PURE__ */ jsx(Button, { variant: "quiet", children: "Copy" }), children: /* @__PURE__ */ jsxs(Prose, { children: [
      /* @__PURE__ */ jsx("p", { children: "Two stations need a visit:" }),
      /* @__PURE__ */ jsxs("ul", { children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Ridge 7" }),
          " stopped reporting at 06:10."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("strong", { children: "Old quarry" }),
          " is at 9% battery."
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(ApprovalCard, { title: "Delete 3 old exports?", request: "rm exports/2023-*.csv", effects: ["Removes 3 files, 48 MB", "Cannot be undone"] }),
    /* @__PURE__ */ jsx(Marker, { busy: true, children: "Waiting for your answer" })
  ] })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
  /* @__PURE__ */ jsx("h1", { children: "Choose a workspace" }),
  /* @__PURE__ */ jsx(PlanSwitcher, { monthly: /* @__PURE__ */ jsxs("div", { className: "ul-grid", children: [
    /* @__PURE__ */ jsx(Pricing, { title: "Solo", price: "$10 / month", features: ["1 editor", "Unlimited drafts"], children: /* @__PURE__ */ jsx("a", { href: "sign-up.html?plan=solo-month", children: "Start solo" }) }),
    /* @__PURE__ */ jsx(Pricing, { title: "Studio", price: "$30 / month", features: ["5 editors", "Shared review"], children: /* @__PURE__ */ jsx("a", { href: "sign-up.html?plan=studio-month", children: "Start a studio" }) })
  ] }), annual: /* @__PURE__ */ jsxs("div", { className: "ul-grid", children: [
    /* @__PURE__ */ jsx(Pricing, { title: "Solo", price: "$96 / year", features: ["1 editor", "Unlimited drafts"], children: /* @__PURE__ */ jsx("a", { href: "sign-up.html?plan=solo-year", children: "Start solo" }) }),
    /* @__PURE__ */ jsx(Pricing, { title: "Studio", price: "$288 / year", features: ["5 editors", "Shared review"], children: /* @__PURE__ */ jsx("a", { href: "sign-up.html?plan=studio-year", children: "Start a studio" }) })
  ] }) }),
  /* @__PURE__ */ jsx(Faq, { title: "Billing questions", items: [{ question: "When am I billed?", answer: "At the beginning of each selected period." }, { question: "Can I try it first?", answer: "Try the sample workspace before choosing a plan." }] })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
  /* @__PURE__ */ jsx("h1", { children: "Join the studio" }),
  /* @__PURE__ */ jsx(AuthForm, { mode: "signup", action: "/signup", footer: /* @__PURE__ */ jsx("a", { href: "sign-in.html", children: "Already registered? Log in" }) })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
  /* @__PURE__ */ jsx("h1", { children: "Recover access" }),
  /* @__PURE__ */ jsx(AuthForm, { mode: "reset", action: "/reset", description: "Enter your account email to request a reset link.", footer: /* @__PURE__ */ jsx("a", { href: "sign-in.html", children: "Return to login" }) })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
  /* @__PURE__ */ jsx("h1", { children: "Talk to the team" }),
  /* @__PURE__ */ jsx(ContactForm, { title: "Send a request", action: "/support", topics: ["Account access", "Billing", "Other"], children: /* @__PURE__ */ jsx("p", { children: "For your security, leave passwords out of your message." }) }),
  /* @__PURE__ */ jsx(Faq, { title: "Quick answers", items: [{ question: "Where are my invoices?", answer: "Open the billing tab in Settings." }] })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
  /* @__PURE__ */ jsx("h1", { children: "Book a site visit" }),
  /* @__PURE__ */ jsx(PhaseBanner, { phase: "Beta", href: "#feedback", link: "Give feedback", children: "New visit request form" }),
  /* @__PURE__ */ jsx(TaskList, { label: "Visit request", tasks: [{ title: "Check the schedule", href: "#dates", status: "Step 1" }, { title: "Request a visit", href: "#request", status: "Step 2" }] }),
  /* @__PURE__ */ jsxs("div", { className: "ul-grid", children: [
    /* @__PURE__ */ jsxs("section", { id: "dates", children: [
      /* @__PURE__ */ jsx("h2", { children: "Visit schedule" }),
      /* @__PURE__ */ jsx(Calendar, { month: "2028-02", events: [{ date: "2028-02-29", title: "Last day to visit", href: "#request" }] })
    ] }),
    /* @__PURE__ */ jsx("form", { id: "request", method: "post", action: "/visits", children: /* @__PURE__ */ jsxs(Fieldset, { legend: "Visit details", hint: "All times are local.", children: [
      /* @__PURE__ */ jsx(Field, { label: "Visit date", name: "date", type: "date", min: "2028-02-01", max: "2028-02-29", required: true }),
      /* @__PURE__ */ jsx(TimePicker, { label: "Arrival", name: "time", min: "09:00", max: "17:00", minutes: 15, required: true }),
      /* @__PURE__ */ jsx(Textarea, { count: true, label: "Access needs (optional)", name: "notes", maxLength: 200 }),
      /* @__PURE__ */ jsx(Button, { type: "submit", children: "Request visit" })
    ] }) })
  ] }),
  /* @__PURE__ */ jsx("div", { id: "feedback", children: /* @__PURE__ */ jsx(Feedback, { question: "Was this form clear?", action: "/feedback" }) })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
  /* @__PURE__ */ jsx("h1", { children: "Response times" }),
  /* @__PURE__ */ jsx(InPageNavigation, { label: "In this report", sections: [{ id: "trend", title: "Daily readings" }, { id: "spread", title: "Spread" }] }),
  /* @__PURE__ */ jsxs("section", { id: "trend", children: [
    /* @__PURE__ */ jsx("h2", { children: "Daily readings" }),
    /* @__PURE__ */ jsx(LineChart, { area: true, label: "Minutes until first reply", labels: ["Mon", "Tue", "Wed", "Thu", "Fri"], series: [{ name: "Support", values: [4, 15, 8, 10, 13] }], unit: " min" })
  ] }),
  /* @__PURE__ */ jsxs("section", { id: "spread", children: [
    /* @__PURE__ */ jsx("h2", { children: "Spread" }),
    /* @__PURE__ */ jsx(Distribution, { label: "First replies", values: [4, 15, 8, 10, 13], unit: " min" })
  ] }),
  /* @__PURE__ */ jsx(SummaryBox, { title: "Reading notes", points: ["Tuesday had the longest wait.", "Weekends are excluded."] })
] }), /* @__PURE__ */ jsxs("main", { className: "ul-page", children: [
  /* @__PURE__ */ jsx("h1", { children: "Along the river" }),
  /* @__PURE__ */ jsx(FeatureSpotlight, { title: "A field guide to the river", items: [{ title: "Start at the estuary", body: "Follow the tidal path inland from the harbour." }, { title: "Walk upstream", body: "Use the towpath to reach the reed beds." }], media: /* @__PURE__ */ jsx(StatStrip, { items: [{ label: "Walks", value: "2" }, { label: "Distance", value: "9 km" }] }) }),
  /* @__PURE__ */ jsxs("div", { className: "ul-grid", children: [
    /* @__PURE__ */ jsx(CaseStudy, { category: "Coast", title: "Tide lines", href: "#walks", link: "See itinerary", children: "The first four kilometres follow the water." }),
    /* @__PURE__ */ jsx(CaseStudy, { category: "Wetlands", title: "Reed beds", href: "#walks", link: "See itinerary", children: "Five kilometres of quiet paths beyond the lock." })
  ] }),
  /* @__PURE__ */ jsxs("section", { id: "walks", children: [
    /* @__PURE__ */ jsx("h2", { children: "Itinerary" }),
    /* @__PURE__ */ jsx(Timeline, { events: [{ date: "09:00", title: "Meet at the harbour" }, { date: "10:30", title: "Cross the lock" }] })
  ] }),
  /* @__PURE__ */ jsx(Newsletter, { title: "Get the next guide", description: "One walk each month.", action: "/subscribe" })
] })];
export {
  stdin_default as default
};
