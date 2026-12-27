import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { build } from "esbuild";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { DataTable } from "./dist/index.js";
const { components } = JSON.parse(readFileSync("catalog.json", "utf8"));
const inGroup = (g) => components.filter((c) => c.group === g).length;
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
    assert.equal(await page.locator("main svg polyline").count(), 3);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.screenshot({ path: join(tmpdir(), `kit-${width}.png`) });
    await page.fill("#query", "Dialog");
    assert.equal(await page.locator("main > article:visible").count(), 1);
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
  // Rendered contrast audit: every preset, light and dark, on the real gallery.
  await page.setViewportSize({ width: 1280, height: 850 });
  // Reduced motion also turns off colour transitions, so values are final.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(new URL("index.html", import.meta.url).href);
  const themes = JSON.parse(readFileSync("themes.json", "utf8"));
  const styles = JSON.parse(readFileSync("styles.json", "utf8"));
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
          return [...new Set(out)];
        },
        [theme.name, mode === "dark", style.name],
      );
      assert.deepEqual(failures, [], `${style.name} ${theme.name} ${mode}`);
    }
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
      contents: `import {createRoot} from 'react-dom/client';import {Dialog,DataTable,Tabs,SearchList} from '@gege010/ui-lib'; createRoot(document.querySelector('main')).render(<><Dialog title="Test" trigger="Open">Details</Dialog><DataTable {...${JSON.stringify(table)}}/><Tabs label="Test" items={[{title:'A',body:'One'},{title:'B',body:'Two'}]}/><SearchList label="Find" items={['red','blue']}/></>)`,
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
      contents: `import {createRoot} from 'react-dom/client';import {Combobox,DatePicker,CommandPalette,Tooltip,Drawer,Button} from '@gege010/ui-lib'; createRoot(document.querySelector('main')).render(<><Combobox label="Station" options={['Ridge 4','Creek bed','North slope']}/><DatePicker label="Date" value="2026-12-18"/><CommandPalette label="Search commands" groups={[{title:'Go to',items:['Stations','Readings']}]}/><Tooltip tip="Explains"><Button>Tip</Button></Tooltip><Drawer trigger="Filters" title="Filters">Body</Drawer></>)`,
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
