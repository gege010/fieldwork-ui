import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import * as ui from "./dist/index.js";
import { build } from "esbuild";
import assert from "node:assert/strict";
const text = (f) => read(f, "utf8"),
  components = JSON.parse(text("examples.json")),
  references = JSON.parse(text("references.json")),
  screens = JSON.parse(text("screens.json"));
assert.deepEqual(components.map((c) => c.name).sort(), Object.keys(ui).sort());
// Provider terms are discovery hints, not API compatibility or copied blocks.
const related = {
  "character-count": "Textarea",
  "back-link": "Link",
  "exit-this-page": "ExitThisPage",
  "input-mask": "InputMask",
  "area-chart": "LineChart",
  "autocomplete": "Combobox",
  "breadcrumb": "Breadcrumbs",
  "bubble": "Message",
  "callout": "Alert",
  "chart": "LineChart",
  "checkboxes": "CheckboxGroup",
  "collapsible": "Accordion",
  "collection": "ItemList",
  "command": "CommandPalette",
  "composer": "PromptBox",
  "data-visualizations": "Analytics",
  "date-input": "DatePicker",
  "details": "Accordion",
  "divider": "Separator",
  "dropdown-menu": "ActionMenu",
  "empty": "EmptyState",
  "error-message": "Field",
  "file-input": "FileUpload",
  "form": "Fieldset",
  "frame": "Card",
  "generic-header": "Header",
  "group": "ButtonGroup",
  "input": "Field",
  "input-otp": "OtpField",
  "input-prefix-suffix": "InputGroup",
  "inset-text": "SummaryBox",
  "item": "ItemList",
  "label": "Field",
  "language-navigation": "LanguageSelector",
  "list": "ItemList",
  "memorable-date": "DatePicker",
  "message-scroller": "Conversation",
  "meter": "LevelMeter",
  "modal": "Dialog",
  "native-select": "Select",
  "notification-banner": "Banner",
  "number-field": "Stepper",
  "one-time-password-field": "OtpField",
  "panel": "Card",
  "password-input": "PasswordField",
  "password-toggle-field": "PasswordField",
  "preview-card": "HoverCard",
  "process-list": "Steps",
  "progress-bar": "Progress",
  "radio-buttons": "RadioGroup",
  "radio-card-group": "RadioCards",
  "radios": "RadioGroup",
  "range-slider": "Slider",
  "search": "SearchList",
  "select-native": "Select",
  "service-navigation": "NavigationMenu",
  "sheet": "Drawer",
  "side-navigation": "Sidebar",
  "site-alert": "Banner",
  "spark-chart": "SparkLine",
  "step-indicator": "Steps",
  "summary-list": "DescriptionList",
  "tab-navigation": "Tabs",
  "table": "DataTable",
  "tag": "Badge",
  "text-input": "Field",
  "typography": "Prose",
  "validation": "ErrorSummary",
  "comparator": "Comparison",
  "contact": "ContactForm",
  "content": "ContentSection",
  "faqs": "Faq",
  "features": "FeatureList",
  "forgot-password": "AuthForm",
  "hero-section": "Hero",
  "login": "AuthForm",
  "sign-up": "AuthForm",
  "stats": "StatStrip"
};
const normalize = s => s.toLowerCase().replaceAll("-", "");
const byName = new Map(components.map(c => [normalize(c.name), c.name]));
for (const ref of references) {
  const key = ref.source === "tailark" ? ref.name.replace(/^(veil|dusk|mist)-/, "").replace(/-\d+$/, "") : ref.name;
  if (ref.source === "tailark" && key === "landing") {
    ref.match = "screen";
    ref.local = "landing";
    continue;
  }
  const direct = byName.get(normalize(key));
  ref.local = direct ?? related[key] ?? null;
  ref.match = !ref.local ? "external" : direct && key === ref.name && !related[key] ? "name" : "related";
  assert.ok(!ref.local || byName.has(normalize(ref.local)), ref.name);
}
const keywords = name => [...new Set(references.filter(r => r.local === name).flatMap(r => [r.source,r.name]))].join(" ");
// The gallery's opening boards: small working screens built from the kit.
const boards = {
  ops: `<>
<StatCard label="Active stations" value="128" delta="12%" trend="up" data={[82,90,88,97,104,111,128]} detail="6 came online on Friday" />
<StatCard label="Readings today" value="3,402" delta="4%" trend="up" data={[2900,3100,2980,3220,3150,3300,3402]} detail="Synced 4 minutes ago" />
<StatCard label="Open alerts" value="7" delta="3" trend="down" good={true} data={[14,12,13,10,9,9,7]} detail="2 need a site visit" />
<div className="ul-card wide"><div className="ul-card-body"><TrendChart label="Soil moisture, last 12 weeks" data={[18,22,19,24,29,27,33,31,36,40,38,44]} /></div></div>
<div className="ul-card"><div className="ul-card-body"><h2>Field team</h2><div className="who"><AvatarGroup label="Field team" names={["Ana Ruiz","Tomas Berg","Wen Li","Kofi Mensah","Ida Holm","Ravi Nair"]} /><Badge tone="positive">On site</Badge></div><Progress label="Survey complete" value={68} /><div className="ul-row"><Button>Plan a visit</Button><Button variant="secondary">Message</Button></div></div></div>
<div className="ul-card half"><div className="ul-card-body"><h2>New report</h2><Field label="Report title" defaultValue="December soil survey" /><SegmentedControl label="Range" name="showcase-range" options={["7 days","30 days","Season"]} /><Switch label="Email me when it is ready" defaultChecked /></div></div>
<div className="ul-card half"><div className="ul-card-body"><h2>Latest activity</h2><Toast title="Export ready" tone="positive">Readings.csv is in your downloads.</Toast><Alert tone="negative" title="Ridge 7 is offline">The gauge stopped reporting at 06:10.</Alert></div></div>
</>`,
  sales: `<>
<div className="ul-card wide"><div className="ul-card-body"><div className="who"><div className="big"><small>Closed this quarter</small><strong>$2,079,420</strong></div><StatStrip items={[{label:"Deals won",value:"141"},{label:"Win rate",value:"20%"},{label:"Average deal",value:"$14,748"}]} /></div><ColumnChart label="Revenue by day" variant="dots" highlight={[30,47]} marker={{index:42,text:"Best day: $63,360"}} data={[12,15,11,14,18,13,16,12,17,19,14,15,18,16,13,17,20,15,18,14,16,19,17,15,18,21,16,19,17,20,24,28,22,27,31,26,29,33,27,30,35,29,38,32,30,34,31,36,22,19,24,21].map((value,i)=>({label:i<48?"Day "+(i+1):"Forecast "+(i-47),value}))} /></div></div>
<div className="ul-card"><div className="ul-card-body"><Gauge label="Quarter goal" value={85} detail="$2.07M of $2.44M" /></div></div>
<div className="ul-card"><div className="ul-card-body"><Funnel label="Pipeline" stages={[{label:"Leads",value:711},{label:"Calls",value:479},{label:"Demos",value:327},{label:"Offers",value:224},{label:"Won",value:141}]} /></div></div>
<div className="ul-card"><div className="ul-card-body"><h2>Top sellers</h2><Leaderboard label="Top sellers" items={[{name:"Ben Carver",value:"$467,981",trend:[4,6,5,7,8,6,9,10]},{name:"Nora Hadley",value:"$443,728",trend:[5,5,6,6,7,8,7,9]},{name:"Alice Kane",value:"$354,587",trend:[3,4,6,5,5,6,7,6]},{name:"Marco Bellini",value:"$254,736",trend:[2,3,3,4,3,5,4,5]}]} /></div></div>
<div className="ul-card"><div className="ul-card-body"><Heatmap label="When buyers pick up" unit=" calls" rows={["Mon","Tue","Wed","Thu","Fri"]} columns={["8","10","12","14","16"]} values={[[2,5,3,7,4],[3,8,4,9,5],[1,6,5,8,3],[2,4,3,6,2],[1,2,2,3,1]]} /></div></div>
</>`,
  home: `<>
<div className="ul-card"><div className="ul-card-body"><h2>Power by room</h2><BarList items={[{label:"Kitchen",value:94},{label:"Living room",value:27},{label:"Bedroom",value:10},{label:"Office",value:5}]} /></div></div>
<div className="ul-card wide"><div className="ul-card-body"><div className="who"><StatStrip items={[{label:"Used today",value:"27.9 kWh"},{label:"Cost",value:"$5.45"}]} /><SegmentedControl label="Scene" name="showcase-scene" options={["Evening","Movie","Sleep","Away"]} /></div><ColumnChart label="Energy use by hour" highlight={[0,19]} marker={{index:19,text:"Now, 19:40"}} data={[6,5,4,4,4,5,9,12,8,6,5,7,9,8,6,7,10,14,18,16,11,9,8,7].map((value,i)=>({label:String(i).padStart(2,"0")+":00",value}))} /></div></div>
<div className="ul-card"><div className="ul-card-body"><Stepper label="Thermostat" unit="°C" defaultValue={22} min={10} max={30} step={0.5} /><Switch label="Hold this temperature" defaultChecked /><Switch label="Open the blinds at 07:00" /></div></div>
<div className="ul-card"><div className="ul-card-body"><LevelMeter label="Car battery" value={57} projected={90} detail="Reaches 90% by 06:00" /><Button>Start charging</Button></div></div>
<div className="ul-card"><div className="ul-card-body"><h2>At home</h2><AvatarGroup label="At home" names={["Ana Ruiz","Tomas Berg","Wen Li"]} /><Timeline events={[{date:"19:12",title:"Front door locked"},{date:"18:40",title:"Garage closed"}]} /></div></div>
</>`,
  launch: `<>
<div className="ul-card full launch"><div className="ul-card-body"><Sticker variant="stamp" tilt={10}><strong>Beta</strong><span>Free in 2027</span></Sticker><h2 className="wordmark">Brushwork</h2><p>Turn one line of text into a set of finished images.</p><PromptBox label="Describe the image" placeholder="A lighthouse at dusk, painted in thick strokes" optionsLabel="Finish" options={["Paper","Chrome","Clay","Felt"]} submit="Generate" /></div></div>
<div className="ul-card half"><div className="ul-card-body"><h2>Book a stay</h2><SearchBar label="Find a room" fields={[{label:"Where",placeholder:"Island or town"},{label:"Dates",placeholder:"Add dates"},{label:"Guests",placeholder:"2 adults"}]} /><Ticket meta="Night run club" title="Riverside 10K" fields={[{label:"Date",value:"Fri 16 May"},{label:"Start",value:"21:30"},{label:"Wave",value:"B"}]} stub="Bib" code="0427" /></div></div>
<div className="ul-card half"><div className="ul-card-body"><h2>Down jacket</h2><SpecList label="Down jacket" items={[{label:"Rated to",value:"-25 °C"},{label:"Fill",value:"800 goose down"},{label:"Weight",value:"640 g"}]} /><CodeWindow title="checkout-api: test run" status="Passed" tone="positive" lines={["$ npm test","214 tests passed","3 flaky tests repaired","Done in 41s"]} /></div></div>
</>`,
};
const boardNames = { ops: "Operations", sales: "Sales", home: "Smart home", launch: "Launch page" };
const source = `import {${Object.keys(ui)}} from './index.js';export default [${components.map((c) => c.example).join(",")},${[...Object.values(boards), ...screens.map((s) => s.code)].join(",")}]`;
await build({
  stdin: { contents: source, loader: "tsx", resolveDir: process.cwd() },
  format: "esm",
  jsx: "automatic",
  outfile: "dist/examples.js",
});
const { default: built } = await import("./dist/examples.js");
const examples = built.slice(0, components.length),
  showcaseMarkup = Object.keys(boards)
    .map(
      (k, i) =>
        `<div class="bento" data-board="${k}"${i ? " hidden" : ""}>${renderToStaticMarkup(built[components.length + i], { identifierPrefix: "show-" + k })}</div>`,
    )
    .join(""),
  boardPicker = Object.entries(boardNames)
    .map(
      ([k, label], i) =>
        `<label><input type="radio" name="ul-board" value="${k}"${i ? "" : " checked"}>${label}</label>`,
    )
    .join("");
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
mkdirSync("html", { recursive: true });
let cards = "";
components.forEach(({ name, group, when, example }, i) => {
  const markup = `<div class="ul-kit"${name === "SearchList" ? " data-ul-search" : ""}>${renderToStaticMarkup(examples[i], { identifierPrefix: name })}</div>`;
  write(`html/${name}.html`, markup + "\n");
  cards += `<article data-terms="${escape(keywords(name)).replaceAll('"', "&quot;")}" data-group="${group}" id="${name}"><div class="meta"><small>${group}</small><h2>${name}</h2><p>${when}</p></div><div class="sample">${markup}<details class="source"><summary>View code</summary><pre>${escape(example)}</pre><pre>${escape(markup)}</pre></details></div></article>`;
});
// Whole pages composed from the kit, each a standalone file.
mkdirSync("html/screens", { recursive: true });
screens.forEach(({ name, title }, i) => {
  const page = built[components.length + Object.keys(boards).length + i];
  write(
    `html/screens/${name}.html`,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="stylesheet" href="../../src/style.css"><link rel="stylesheet" href="../../themes.css"><link rel="stylesheet" href="../../src/styles.css"><style>body{margin:0}</style></head><body class="ul-kit">${renderToStaticMarkup(page, { identifierPrefix: name })}<script src="../../html-behavior.js"></script></body></html>\n`,
  );
});
const styles = JSON.parse(text("styles.json"));
// Fonts go inline in the gallery so index.html works from a downloaded folder.
const stylesCss = text("src/styles.css").replace(
  /url\("\.\.\/fonts\/([\w-]+\.woff2)"\)/g,
  (_, f) => `url("data:font/woff2;base64,${read("fonts/" + f).toString("base64")}")`,
);
// Theme presets: one CSS file generated from themes.json.
const themes = JSON.parse(text("themes.json"));
const tokenBlock = (selector, tokens) =>
  `${selector} {\n${Object.entries(tokens)
    .map(([k, v]) => `  --ul-${k}: ${v};`)
    .join("\n")}\n}\n`;
write(
  "themes.css",
  '/* Generated from themes.json by build.mjs. Add data-ul-theme="NAME" to .ul-kit. */\n' +
    themes
      .map(
        (t) =>
          tokenBlock(`.ul-kit[data-ul-theme="${t.name}"]`, t.light) +
          tokenBlock(
            `.ul-kit[data-ul-theme="${t.name}"][data-theme="dark"]`,
            t.dark,
          ),
      )
      .join(""),
);
write(
  "catalog.json",
  JSON.stringify({ components, screens, references }, null, 2) + "\n",
);
const groups = [...new Set(components.map((c) => c.group))];
write(
  "index.html",
  text("gallery.html")
    .replace(
      "/*kit*/",
      () => text("src/style.css") + text("themes.css") + stylesCss,
    )
    .replace(
      "<!--styles-->",
      styles
        .map(
          (st, i) =>
            `<label><input type="radio" name="ul-style" value="${st.name}"${i ? "" : " checked"}>${st.label}</label>`,
        )
        .join(""),
    )
    .replace("/*style-data*/", () =>
      JSON.stringify(styles.map(({ name, theme, summary }) => ({ name, theme, summary }))),
    )
    .replace("<!--showcase-->", () => showcaseMarkup)
    .replace("<!--boards-->", () => boardPicker)
    .replace(
      "<!--themes-->",
      themes
        .map((t) => `<option value="${t.name}">${t.name}</option>`)
        .join(""),
    )
    .replace("/*events*/", () => text("html-behavior.js"))
    .replace("<!--entries-->", () => cards)
    .replace(
      "<!--groups-->",
      groups.map((g) => `<option>${g}</option>`).join(""),
    )
    .replace("COUNT", components.length),
);
console.log({ components: components.length, screens: screens.length, references: references.length });
