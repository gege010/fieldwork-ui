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
      await page.locator("article:visible").count(),
      components.length,
    );
    assert.equal(await page.locator("svg polyline").count(), 2);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.screenshot({ path: join(tmpdir(), `kit-${width}.png`) });
    await page.fill("#query", "Dialog");
    assert.equal(await page.locator("article:visible").count(), 1);
    await page.click("#Dialog button");
    assert.ok(await page.isVisible("dialog"));
    await page.keyboard.press("Escape");
    assert.ok(!(await page.isVisible("dialog")));
    await page.fill("#query", "");
    await page.selectOption("#category", "Data");
    assert.equal(
      await page.locator("article:visible").count(),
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
    console.log("HTML", width, "passed");
  }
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
