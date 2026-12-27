import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { DataTable } from "./dist/index.js";
const { components, screens } = JSON.parse(readFileSync("catalog.json", "utf8"));
const inGroup = (g) => components.filter((c) => c.group === g).length;
// The same steps run on the static gallery and on the live React components.
async function newParts(page, react) {
  const $ = (q) => page.locator(q),
    press = (k) => page.keyboard.press(k),
    active = () => page.evaluate(() => document.activeElement.textContent.trim());
  const mask = $("#InputMask input");
  await mask.fill("12345678");
  await press("Tab");
  assert.equal(await mask.inputValue(), "123-456-78");
  await mask.fill("12bad");
  await press("Tab");
  assert.equal(await mask.inputValue(), "12bad");
  assert.ok(await mask.evaluate(el => el.validity.patternMismatch));
  assert.equal(await $("#ExitThisPage a").getAttribute("rel"), "nofollow noreferrer");
  const count = $("#Textarea textarea");
  await count.fill("abc");
  assert.equal(await $("#Textarea [data-ul-count]").innerText(), "77 characters left");
  await $("#PlanSwitcher input[value=month]").focus();
  await press("ArrowRight");
  assert.ok(await $("#PlanSwitcher [data-term=year]").isVisible());
  assert.ok(!(await $("#PlanSwitcher [data-term=month]").isVisible()));
  await press("ArrowLeft");
  assert.ok(await $("#PlanSwitcher [data-term=month]").isVisible());
  await $("#FeatureSpotlight summary").last().press("Enter");
  assert.equal(await $("#FeatureSpotlight details[open]").count(),2);
  await $("#TimePicker input").fill("10:07");
  assert.ok(await $("#TimePicker input").evaluate(el => el.validity.stepMismatch));
  await $("#SkipLink a").focus();
  assert.ok(await $("#SkipLink a").evaluate(el => el.offsetWidth > 1));
  // Data grid
  const rows = $("#DataGrid tbody tr:visible");
  assert.equal(await rows.count(), 4);
  await page.click("#DataGrid thead button:has-text('Readings')");
  assert.match(await rows.first().innerText(), /Old quarry/);
  await page.click("#DataGrid thead button:has-text('Readings')");
  assert.match(await rows.first().innerText(), /Harbour wall/);
  await page.check("#DataGrid thead input");
  assert.equal(await page.innerText("#DataGrid .ul-grid-actions [role=status]"), "4 selected");
  await page.click("#DataGrid button:text-is('Next')");
  assert.equal(await rows.count(), 2);
  assert.ok(!(await page.isChecked("#DataGrid thead input")));
  await page.fill("#DataGrid input[type=search]", "mill");
  assert.equal(await rows.count(), 1);
  assert.match(await page.innerText("#DataGrid > div .ul-row, #DataGrid .ul-row >> nth=-1"), /1 rows, page 1 of 1/);
  await page.fill("#DataGrid input[type=search]", "zzz");
  assert.ok(await page.isVisible("#DataGrid .ul-grid-none"));
  await page.fill("#DataGrid input[type=search]", "");
  // Toggles and toolbar
  await page.click("#Toggle .ul-toggle");
  assert.equal(await page.getAttribute("#Toggle .ul-toggle", "aria-pressed"), "false");
  assert.equal(await $("#Toolbar button[tabindex='0']").count(), 1);
  await page.focus("#Toolbar button >> nth=0");
  await press("ArrowRight");
  assert.equal(await active(), "Italic");
  await press("End");
  assert.equal(await active(), "Redo");
  // Form controls
  const all = $("#CheckboxGroup [data-ul-all]");
  assert.ok(await all.evaluate((x) => x.indeterminate));
  await all.click();
  assert.equal(await $("#CheckboxGroup input:checked").count(), 4);
  await page.click("#CheckboxGroup label:has-text('High water')");
  assert.ok(await all.evaluate((x) => x.indeterminate));
  await page.fill("#OtpField input", "12a34 56789");
  assert.equal(await page.inputValue("#OtpField input"), "123456");
  assert.equal(await $("#OtpField b").allInnerTexts().then((t) => t.join("")), "123456");
  await page.click("#PasswordField button");
  assert.equal(await page.getAttribute("#PasswordField input", "type"), "text");
  assert.equal(await page.getAttribute("#PasswordField button", "aria-label"), "Hide password");
  await page.click("#MultiSelect summary");
  await page.fill("#MultiSelect input[type=search]", "creek");
  assert.equal(await $("#MultiSelect .ul-multi-list label:visible").count(), 1);
  await page.click("#MultiSelect .ul-multi-list label:visible");
  await press("Escape");
  assert.equal(await page.innerText("#MultiSelect summary"), "3 selected");
  await page.click("#MultiSelect [aria-label='Remove Ridge 4']");
  assert.equal(await $("#MultiSelect li").count(), 2);
  // Date range: picking backwards still ends in order
  await page.click("#DateRangePicker summary");
  await page.click("#DateRangePicker [data-date='2026-12-20']");
  assert.ok(await page.isVisible("#DateRangePicker .ul-cal"));
  await page.click("#DateRangePicker [data-date='2026-12-15']");
  assert.ok(!(await page.isVisible("#DateRangePicker .ul-cal")));
  assert.deepEqual(
    await $("#DateRangePicker input").evaluateAll((x) => x.map((i) => i.value)),
    ["2026-12-15", "2026-12-20"],
  );
  assert.equal(await $("#DateRangePicker td[data-between]").count(), 4);
  await page.click("#ThemeSwitcher label:has-text('Dark')");
  assert.equal(await page.getAttribute("#ThemeSwitcher .ul-kit", "data-theme"), "dark");
  // Menus
  await page.click("#ActionMenu summary");
  await page.waitForFunction(() => document.activeElement.textContent.startsWith("Rename"));
  await press("ArrowDown");
  assert.equal(await active(), "Duplicate");
  await press("End");
  assert.equal(await active(), "Delete");
  await press("ArrowUp");
  assert.equal(await active(), "Pin to top", "disabled items are skipped");
  await press("Escape");
  assert.ok(!(await page.isVisible("#ActionMenu [role=menu]")));
  assert.equal(await active(), "Report actions");
  await page.click("#ContextMenu .ul-context", { button: "right" });
  assert.equal(await active(), "Drop a pin");
  await press("Escape");
  assert.ok(!(await page.isVisible("#ContextMenu [role=menu]")));
  await page.click("#Menubar summary >> nth=0");
  await page.waitForFunction(() => document.activeElement.textContent.startsWith("New note"));
  await press("ArrowRight");
  await page.waitForFunction(() => document.activeElement.textContent.startsWith("Undo"));
  assert.equal(await $("#Menubar details[open]").count(), 1);
  await press("Escape");
  if (await page.isVisible("#NavigationMenu .ul-nav-small summary")) {
    assert.ok(!(await page.isVisible("#NavigationMenu nav")));
    await page.click("#NavigationMenu .ul-nav-small summary");
  }
  await page.click("#NavigationMenu li summary");
  assert.ok(await page.isVisible("#NavigationMenu li li a"));
  await press("Escape");
  assert.ok(!(await page.isVisible("#NavigationMenu li li a")));
  await page.focus("#HoverCard a");
  await page.waitForSelector("#HoverCard .ul-hover-card", { state: "visible" });
  await press("Escape");
  await page.waitForSelector("#HoverCard .ul-hover-card", { state: "hidden" });
  // Overlays and feedback
  await page.click("#AlertDialog button >> nth=0");
  assert.equal(await active(), "Cancel", "the safe choice has focus");
  await page.click("#AlertDialog dialog footer button >> nth=1");
  assert.ok(!(await page.isVisible("#AlertDialog dialog")));
  const toast = (detail) =>
    page.evaluate((d) => document.dispatchEvent(new CustomEvent("ul-toast", { detail: d })), detail);
  await toast({ title: "<b>One</b>", tone: "negative" });
  await toast({ title: "Two", tone: "negative" });
  await page.waitForSelector("#Toaster li >> nth=1");
  assert.match(await page.innerText("#Toaster li >> nth=0"), /<b>One<\/b>/, "text is never parsed as HTML");
  await page.click("#Toaster li >> nth=0 >> text=Dismiss");
  await page.click("#Toaster li >> nth=0 >> text=Dismiss");
  assert.equal(await $("#Toaster li").count(), 0);
  await page.click("#Banner button");
  assert.ok(!(await page.isVisible("#Banner .ul-banner")));
  // Layout
  await page.focus("#Resizable .ul-split > [role=separator]");
  await press("ArrowRight");
  assert.equal(await page.getAttribute("#Resizable .ul-split > [role=separator]", "aria-valuenow"), "43");
  await press("End");
  assert.equal(await page.getAttribute("#Resizable .ul-split > [role=separator]", "aria-valuenow"), "80");
  await page.click("#Carousel button:text-is('Next')");
  assert.equal(await page.innerText("#Carousel [role=status]"), "2 of 5");
  // Agent parts
  await page.click("#Questionnaire [type=submit]");
  assert.match(await page.innerText("#Questionnaire [role=alert]"), /Choose an answer/);
  await page.click("#Questionnaire label:has-text('Battery')");
  await page.click("#Questionnaire [type=submit]");
  assert.equal(await page.innerText("#Questionnaire output"), "Question 2 of 2");
  await page.click("#Questionnaire button:text-is('Back')");
  assert.ok(await page.isChecked("#Questionnaire input[value=Battery]"));
  await page.click("#ApprovalCard button:text-is('Do not allow')");
  assert.equal(await page.innerText("#ApprovalCard [role=status]"), "Not allowed");
  assert.ok(!(await page.isVisible("#ApprovalCard footer")));
  const log = $("#Conversation .ul-chat-log"),
    gap = () => log.evaluate((x) => x.scrollHeight - x.scrollTop - x.clientHeight),
    grow = () =>
      log.evaluate((x) => {
        const p = document.createElement("p");
        p.style.cssText = "height:300px;flex:none";
        x.append(p);
      });
  await grow();
  await page.waitForTimeout(80);
  assert.ok((await gap()) < 2, "follows new messages");
  await log.evaluate((x) => (x.scrollTop = 0));
  await page.waitForSelector("#Conversation .ul-chat-latest", { state: "visible" });
  await grow();
  await page.waitForTimeout(80);
  assert.ok((await gap()) > 300, "stays put while the reader looks back");
  await page.click("#Conversation .ul-chat-latest");
  await page.waitForSelector("#Conversation .ul-chat-latest", { state: "hidden" });
  // Charts: hover readout and table agree with the data
  await page.hover("#LineChart .ul-plot-hits > div >> nth=3");
  assert.match(await page.innerText("#LineChart .ul-plot-tip:visible"), /Apr[\s\S]*58 cm[\s\S]*No data/);
  assert.equal(await $("#LineChart g[data-series='1'] .ul-plot-line").count(), 2, "a gap splits the line");
  await page.click("#BarChart summary");
  assert.match(await page.innerText("#BarChart tbody tr >> nth=5"), /Jun\s+110\s+6/);
  console.log(react ? "React" : "HTML", "new parts passed");
}
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.setDefaultTimeout(3500);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(new URL("index.html", import.meta.url).href);
    assert.equal(
      await page.locator("main > article:visible").count(),
      components.length,
    );
    assert.equal(await page.locator("main svg polyline").count(), 5);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.screenshot({ path: join(tmpdir(), `kit-${width}.png`) });
    await page.fill("#query", "shadcn sheet");
    assert.ok(await page.isVisible("#Drawer"));
    await page.fill("#query", "Dialog");
    // Dialog and AlertDialog.
    assert.equal(await page.locator("main > article:visible").count(), 2);
    await page.click("#Dialog button");
    assert.ok(await page.isVisible("dialog"));
    await page.keyboard.press("Escape");
    assert.ok(!(await page.isVisible("dialog")));
    await page.fill("#query", "");
    await page.selectOption("#category", "Data");
    assert.equal(
      await page.locator("main > article:visible").count(),
      inGroup("Data"),
    );
    await page.selectOption("#category", "All");
    await page.click("#theme");
    assert.equal(
      await page.locator("#Hero .ul-kit").getAttribute("data-theme"),
      "dark",
    );
    await page.click("#Tabs [role=tab]");
    await page.keyboard.press("ArrowRight");
    assert.match(
      await page.innerText("#Tabs [role=tabpanel]:visible"),
      /calendar/,
    );
    await page.fill("#SearchList input", "Reports");
    assert.equal(await page.locator("#SearchList li:visible").count(), 1);
    await page.click("#DataTable th:last-child button");
    assert.equal(
      await page.innerText("#DataTable tbody tr:first-child td:last-child"),
      "7",
    );
    await page.selectOption("#preset", "clinic");
    assert.equal(
      await page.locator("#Hero .ul-kit").getAttribute("data-ul-theme"),
      "clinic",
    );
    assert.equal(
      await page.evaluate(() =>
        getComputedStyle(document.querySelector("#Button .ul-kit"))
          .getPropertyValue("--ul-radius")
          .trim(),
      ),
      "10px",
    );
    await page.selectOption("#preset", "fieldwork");
    await page.fill("#Slider input", "30");
    assert.equal(await page.innerText("#Slider output"), "30 km");
    await page.click("#Menu summary");
    assert.ok(await page.isVisible("#Menu .ul-menu ul"));
    await page.keyboard.press("Escape");
    assert.ok(!(await page.isVisible("#Menu .ul-menu ul")));
    await page.click("#Menu summary");
    await page.click("#Hero h1");
    assert.ok(!(await page.isVisible("#Menu .ul-menu ul")));
    await page.click("#Toast button");
    assert.ok(!(await page.isVisible("#Toast .ul-toast")));
    await page.click("#SegmentedControl label:last-child");
    assert.ok(await page.isChecked("#SegmentedControl label:last-child input"));
    // Combobox: type, move with the arrow keys, pick with Enter.
    await page.fill("#Combobox input", "cr");
    assert.equal(await page.locator("#Combobox [role=option]:visible").count(), 1);
    await page.keyboard.press("Enter");
    assert.equal(await page.inputValue("#Combobox input"), "Creek bed");
    assert.ok(!(await page.isVisible("#Combobox [role=listbox]")));
    await page.fill("#Combobox input", "");
    await page.keyboard.press("ArrowDown");
    assert.equal(
      await page.getAttribute("#Combobox input", "aria-activedescendant"),
      await page.locator("#Combobox [role=option]").nth(1).getAttribute("id"),
    );
    await page.keyboard.press("Escape");
    // Command palette opens from the keyboard and filters as you type.
    await page.click("#Hero h1");
    await page.keyboard.press("Control+k");
    assert.ok(await page.isVisible("#CommandPalette dialog"));
    await page.keyboard.type("export");
    assert.equal(await page.locator("#CommandPalette [role=option]:visible").count(), 1);
    await page.keyboard.press("Enter");
    assert.ok(!(await page.isVisible("#CommandPalette dialog")));
    // Date picker: open the calendar, move a day with the keyboard, choose.
    await page.click("#DatePicker summary");
    assert.ok(await page.isVisible("#DatePicker .ul-cal"));
    await page.focus('#DatePicker [data-date="2026-12-18"]');
    await page.keyboard.press("ArrowRight");
    assert.equal(
      await page.evaluate(() => document.activeElement.dataset.date),
      "2026-12-19",
    );
    await page.keyboard.press("Enter");
    assert.equal(await page.inputValue("#DatePicker input"), "2026-12-19");
    assert.ok(!(await page.isVisible("#DatePicker .ul-cal")));
    await page.click("#DatePicker summary");
    await page.click("#DatePicker .ul-cal-head button:last-child");
    assert.equal(await page.innerText("#DatePicker .ul-cal-head strong"), "January 2027");
    await page.keyboard.press("Escape");
    // Drawer, popover and tooltip.
    await page.click("#Drawer .ul-button");
    assert.ok(await page.isVisible("#Drawer dialog"));
    await page.click("#Drawer footer button");
    assert.ok(!(await page.isVisible("#Drawer dialog")));
    await page.click("#Popover summary");
    assert.ok(await page.isVisible("#Popover [role=group]"));
    await page.keyboard.press("Escape");
    assert.ok(!(await page.isVisible("#Popover [role=group]")));
    await page.focus("#Tooltip .ul-button");
    await page.waitForSelector("#Tooltip [role=tooltip]", { state: "visible" });
    await page.keyboard.press("Escape");
    await page.waitForSelector("#Tooltip [role=tooltip]", { state: "hidden" });
    await page.click("#Stepper button:last-child");
    assert.equal(await page.inputValue("#Stepper input"), "22.5");
    await page.click("#PromptBox label:has-text('Clay')");
    assert.ok(await page.isChecked("#PromptBox input[value=Clay]"));
    await page.check("#boards input[value=sales]");
    assert.ok(await page.isVisible('.bento[data-board="sales"]'));
    assert.ok(!(await page.isVisible('.bento[data-board="ops"]')));
    await page.check("#boards input[value=ops]");
    await page.setInputFiles("#FileUpload input[type=file]", {
      name: "weir.csv",
      mimeType: "text/csv",
      buffer: Buffer.from("a,b\n1,2\n"),
    });
    assert.equal(await page.innerText("#FileUpload .ul-files"), "weir.csv\n8 B");
    console.log("HTML", width, "passed");
  }
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(new URL("index.html", import.meta.url).href);
    await newParts(page, false);
  }
  const live = await build({
    stdin: {
      contents: `import {createRoot} from 'react-dom/client';import {${components.map((c) => c.name)}} from '@gege010/fieldwork';
        createRoot(document.querySelector('main')).render(<>${components.map((c) => `<article id="${c.name}"><div className="ul-kit">${c.example}</div></article>`).join("")}</>)`,
      loader: "tsx",
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    jsx: "automatic",
  });
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("about:blank");
    await page.setContent("<main></main>");
    await page.addStyleTag({ path: "src/style.css" });
    await page.addScriptTag({ content: live.outputFiles[0].text });
    await page.waitForSelector("#AuthForm");
    await newParts(page, true);
  }
  assert.deepEqual(errors, []);
  for (const { name } of screens)
    for (const width of [1280, 768, 320]) {
      await page.setViewportSize({ width, height: 850 });
      await page.goto(new URL(`html/screens/${name}.html`, import.meta.url).href);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${name} fits ${width}px`,
      );
    }
  await page.setViewportSize({ width: 375, height: 850 });
  await page.goto(new URL("html/screens/landing.html", import.meta.url).href);
  for (const cell of await page.locator(".ul-compare [scope=row]").all())
    assert.ok((await cell.boundingBox()).width >= 140, "comparison labels stay readable on a phone");
  console.log(screens.length, "screens fit 320, 768 and 1280px");
  // Rendered contrast audit: every preset, light and dark, on the real gallery.
  await page.setViewportSize({ width: 1280, height: 850 });
  // Reduced motion also turns off colour transitions, so values are final.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(new URL("index.html", import.meta.url).href);
  const themes = JSON.parse(readFileSync("themes.json", "utf8"));
  const styles = JSON.parse(readFileSync("styles.json", "utf8"));
  const contrast = [];
  for (const style of styles)
  for (const theme of themes)
    for (const mode of ["light", "dark"]) {
      const failures = await page.evaluate(
        ([name, dark, look]) => {
          for (const kit of document.querySelectorAll(".ul-kit")) {
            kit.dataset.ulTheme = name;
            kit.dataset.ulStyle = look;
            kit.dataset.theme = dark ? "dark" : "light";
          }
          const probe = document.createElement("canvas").getContext("2d");
          const rgba = (c) => {
            probe.clearRect(0, 0, 1, 1);
            probe.fillStyle = "#000";
            probe.fillStyle = c;
            probe.fillRect(0, 0, 1, 1);
            return [...probe.getImageData(0, 0, 1, 1).data];
          };
          const lum = ([r, g, b]) =>
            [r, g, b]
              .map((v) => v / 255)
              .map((v) =>
                v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
              )
              .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
          const background = (el) => {
            for (let n = el; n; n = n.parentElement) {
              const c = rgba(getComputedStyle(n).backgroundColor);
              if (c[3] > 250) return c;
            }
            return [255, 255, 255, 255];
          };
          const selectors = [
            ".ul-button",
            ".ul-month caption",
            ".ul-inset strong",
            ".ul-distribution dt",
            ".ul-period label",
            ".ul-case small",
            ".ul-button[data-variant=secondary]",
            ".ul-badge[data-tone=positive]",
            ".ul-alert[data-tone=negative] strong",
            ".ul-alert[data-tone=negative] div",
            ".ul-field small",
            ".ul-tabs [aria-selected=true]",
            ".ul-tabs [aria-selected=false]",
            ".ul-segmented label",
            ".ul-pages [aria-current=page]",
            ".ul-pages a:not([aria-current])",
            ".ul-steps li",
            ".ul-slider output",
            ".ul-toast strong",
            ".ul-table th button",
            ".ul-metric span",
            ".ul-crumb a",
            ".ul-avatar",
            ".ul-cta a",
            ".ul-hero > a",
            ".ul-dl dt",
            ".ul-empty div",
            ".ul-stat-head > span:first-child",
            ".ul-delta",
            ".ul-stat small",
            ".ul-card p",
            ".ul-card small",
            ".ul-card h3",
            ".ul-sidebar a",
            ".ul-sidebar-title",
            ".ul-count",
            ".ul-command-trigger",
            ".ul-files small",
            ".ul-drop small",
            ".ul-avatars .ul-avatar",
            ".ul-cal th",
            ".ul-cal [aria-pressed=true]",
            ".ul-badge",
            ".ul-alert div",
            ".ul-strip dt",
            ".ul-strip dd",
            ".ul-columns figcaption",
            ".ul-columns .ul-row",
            ".ul-funnel span",
            ".ul-funnel small",
            ".ul-gauge-label",
            ".ul-gauge-dial small",
            ".ul-heat th",
            ".ul-heat-legend span",
            ".ul-board small",
            ".ul-level-label",
            ".ul-level small",
            ".ul-ruler li strong",
            ".ul-ruler li small",
            ".ul-stepper > span",
            ".ul-stepper-unit",
            ".ul-chips label",
            ".ul-searchbar label",
            ".ul-ticket dt",
            ".ul-ticket-stub span",
            ".ul-sticker",
            ".ul-specs dt",
            ".ul-specs dd",
            ".ul-window figcaption",
            ".ul-window code span",
            ".ul-legend li",
            ".ul-plot-y span",
            ".ul-plot-x span",
            ".ul-plot-data summary",
            ".ul-donut li small",
            ".ul-tracker figcaption span",
            ".ul-toggle",
            ".ul-toggle[aria-pressed=true]",
            ".ul-radio-cards small",
            ".ul-input-group > span",
            ".ul-multi li",
            ".ul-kit .ul-actions > button",
            ".ul-kit .ul-actions > [data-danger]",
            ".ul-kit .ul-actions > [aria-disabled=true]",
            ".ul-actions kbd",
            ".ul-nav summary",
            ".ul-nav li li small",
            ".ul-hover-card small",
            ".ul-banner p",
            ".ul-banner a",
            ".ul-errors a",
            ".ul-items small",
            ".ul-keys kbd",
            ".ul-code code span",
            ".ul-code figcaption span",
            ".ul-message header small",
            ".ul-message[data-mine] p",
            ".ul-file small",
            ".ul-file > i",
            ".ul-trace small",
            ".ul-trace details > div",
            ".ul-marker",
            ".ul-questions output",
            ".ul-approval code",
            ".ul-logos li > *",
            ".ul-compare td",
            ".ul-compare th",
            ".ul-compare thead small",
            ".ul-plot-data th",
            ".ul-plot-data td",
            ".ul-team small",
            ".ul-integrations small",
            ".ul-quotes small",
            ".ul-auth li a",
            ".ul-prose a",
            ".ul-separator span",
          ];
          const out = [];
          for (const sel of selectors)
            for (const el of document.querySelectorAll(
              `:is(main > article, .bento) ${sel}`,
            )) {
              const fg = rgba(getComputedStyle(el).color);
              const a = lum(fg),
                b = lum(background(el));
              const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
              if (ratio < 4.5) out.push(`${sel} ${ratio.toFixed(2)}:1`);
            }
          // Chart marks need 3:1 against the page, and neighbours must differ.
          const page = lum(background(document.querySelector("#DonutChart figure")));
          for (const el of document.querySelectorAll("#LineChart .ul-legend i, #DonutChart li i")) {
            const c = lum(rgba(getComputedStyle(el).getPropertyValue("border-top-color")));
            const m = el.dataset.shape === "bar" ? lum(rgba(getComputedStyle(el).backgroundColor)) : c;
            const ratio = (Math.max(m, page) + 0.05) / (Math.min(m, page) + 0.05);
            if (ratio < 3) out.push(`series ${el.dataset.series} ${ratio.toFixed(2)}:1`);
          }
          return [...new Set(out)];
        },
        [theme.name, mode === "dark", style.name],
      );
      if (failures.length) contrast.push(`${style.name} ${theme.name} ${mode}: ${failures.join(", ")}`);
    }
  assert.deepEqual(contrast, []);
  console.log(
    "Rendered contrast passed for",
    styles.length,
    "styles x",
    themes.length,
    "themes in light and dark",
  );
  const table = {
    caption: "Sort cases",
    columns: ["Numeric", "Text", "Blank", "Nonfinite"],
    rows: [
      [-2, -10, -10, -10],
      ["-10", -2, -2, -2],
      [1.2, "item10", " ", "Infinity"],
      ["1.11", "item2", 3, 3],
    ],
  };
  async function checkSort() {
    const expected = [
      ["-10", "-2", "1.11", "1.2"],
      ["-2", "-10", "item2", "item10"],
      [" ", "-2", "-10", "3"],
      ["-2", "-10", "3", "Infinity"],
    ];
    for (const [i, values] of expected.entries()) {
      const button = page.locator("th button").nth(i);
      const cells = page.locator(`tbody td:nth-child(${i + 1})`);
      await button.click();
      assert.deepEqual(await cells.allTextContents(), values);
      await button.click();
      assert.deepEqual(await cells.allTextContents(), values.toReversed());
    }
  }
  const bundle = await build({
    stdin: {
      contents: `import {createRoot} from 'react-dom/client';import {Dialog,DataTable,Tabs,SearchList} from '@gege010/fieldwork'; createRoot(document.querySelector('main')).render(<><Dialog title="Test" trigger="Open">Details</Dialog><DataTable {...${JSON.stringify(table)}}/><Tabs label="Test" items={[{title:'A',body:'One'},{title:'B',body:'Two'}]}/><SearchList label="Find" items={['red','blue']}/></>)`,
      loader: "tsx",
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    jsx: "automatic",
  });
  await page.goto("about:blank");
  await page.setContent('<main class="ul-kit"></main>');
  await page.addStyleTag({ path: "src/style.css" });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  await page.click("main > button");
  assert.ok(await page.isVisible("dialog"));
  await page.click("dialog button");
  await checkSort();
  await page.locator("[role=tab]").first().focus();
  await page.keyboard.press("End");
  assert.equal(await page.innerText("[role=tabpanel]:visible"), "Two");
  await page.fill("input", "red");
  assert.equal(await page.locator("li").count(), 1);
  assert.deepEqual(errors, []);
  const bundle2 = await build({
    stdin: {
      contents: `import {createRoot} from 'react-dom/client';import {Combobox,DatePicker,CommandPalette,Tooltip,Drawer,Button} from '@gege010/fieldwork'; createRoot(document.querySelector('main')).render(<><Combobox label="Station" options={['Ridge 4','Creek bed','North slope']}/><DatePicker label="Date" value="2026-12-18"/><CommandPalette label="Search commands" groups={[{title:'Go to',items:['Stations','Readings']}]}/><Tooltip tip="Explains"><Button>Tip</Button></Tooltip><Drawer trigger="Filters" title="Filters">Body</Drawer></>)`,
      loader: "tsx",
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    jsx: "automatic",
  });
  await page.goto("about:blank");
  await page.setContent('<main class="ul-kit"></main>');
  await page.addStyleTag({ path: "src/style.css" });
  await page.addScriptTag({ content: bundle2.outputFiles[0].text });
  await page.fill(".ul-combo input", "no");
  await page.keyboard.press("Enter");
  assert.equal(await page.inputValue(".ul-combo input"), "North slope");
  await page.click(".ul-date summary");
  await page.focus('[data-date="2026-12-18"]');
  await page.keyboard.press("ArrowDown");
  assert.equal(await page.evaluate(() => document.activeElement.dataset.date), "2026-12-25");
  await page.keyboard.press("Enter");
  assert.equal(await page.inputValue(".ul-date input"), "2026-12-25");
  await page.keyboard.press("Control+k");
  assert.ok(await page.isVisible(".ul-command"));
  await page.keyboard.type("read");
  await page.keyboard.press("Enter");
  assert.ok(!(await page.isVisible(".ul-command")));
  await page.focus(".ul-tip button");
  await page.waitForSelector("[role=tooltip]", { state: "visible" });
  await page.click("text=Filters");
  assert.ok(await page.isVisible(".ul-drawer"));
  await page.click(".ul-drawer footer button");
  assert.ok(!(await page.isVisible(".ul-drawer")));
  assert.deepEqual(errors, []);
  console.log("React interactions passed, no console errors");
  await page.goto("about:blank");
  await page.setContent(
    `<main class="ul-kit">${renderToStaticMarkup(createElement(DataTable, table))}</main>`,
  );
  await page.addScriptTag({ path: "html-behavior.js" });
  await checkSort();
  assert.deepEqual(errors, []);
  console.log("Static table sorting passed");
} finally {
  await browser.close();
}
