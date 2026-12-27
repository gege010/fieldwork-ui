// Static UI checker: reads HTML, JSX/TSX, Vue, Svelte, Astro and CSS files and
// reports the automated rules in guidelines.json. Read-only, offline, no
// dependencies. A clean run does not prove a page is accessible; the manual
// rules in guidelines.json still apply.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

export const guidelines = JSON.parse(
  readFileSync(new URL("guidelines.json", import.meta.url), "utf8"),
);
const ruleById = Object.fromEntries(guidelines.map((g) => [g.id, g]));
const MARKUP = new Set([
  ".html",
  ".htm",
  ".jsx",
  ".tsx",
  ".vue",
  ".svelte",
  ".astro",
]);
const STYLES = new Set([".css", ".scss", ".less"]);
const JSX = new Set([".jsx", ".tsx"]);
const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "coverage",
]);
const SEVERITY = { info: 0, warning: 1, error: 2 };

// ---------- markup tokenizer ----------
// Emits open/close/text tokens. Understands quoted and {braced} attribute
// values so JSX like onClick={() => a > b} does not end the tag early.
function tokenize(src, jsx, base = 0) {
  const tokens = [];
  let i = 0;
  let text = "";
  let openTags = 0; // open JSX elements; outside them, braces are plain code
  // In JS/TS, "a<b" or "useRef<Type>" is not markup: a tag starts only after
  // an operator, a bracket, the start of a line or the word return.
  const tagContext = (at) => {
    const before = src.slice(Math.max(0, at - 12), at).replace(/\s+$/, "");
    return !before || /(return|[(,=>?:&|{}\[;])$/.test(before);
  };
  const flush = (end) => {
    if (text)
      tokens.push({ type: "text", value: text, at: base + end - text.length });
    text = "";
  };
  while (i < src.length) {
    if (src.startsWith("<!--", i)) {
      const end = src.indexOf("-->", i);
      i = end < 0 ? src.length : end + 3;
      continue;
    }
    if (jsx && openTags > 0 && src[i] === "{") {
      // A JSX expression child counts as unknown text content.
      let depth = 0;
      const start = i;
      for (; i < src.length; i++) {
        if (src[i] === "{") depth++;
        else if (src[i] === "}" && --depth === 0) break;
      }
      i++;
      const inner = src.slice(start + 1, i - 1);
      if (inner.startsWith("/*")) continue;
      // Markup inside an expression, such as items.map((x) => <li>…</li>), is checked too.
      if (inner.includes("<")) {
        flush(start);
        tokens.push(...tokenize(inner, true, base + start + 1));
      }
      text += "{expr}";
      continue;
    }
    let m =
      src[i] === "<" && /^<(\/?)([A-Za-z][\w.:-]*)/.exec(src.slice(i, i + 64));
    if (m && jsx && !m[1] && !tagContext(i)) m = null;
    if (!m) {
      text += src[i++];
      continue;
    }
    flush(i);
    const start = i;
    const closing = m[1] === "/";
    const name = m[2];
    i += m[0].length;
    const attrs = {};
    let spread = false;
    let selfClosing = false;
    while (i < src.length && src[i] !== ">") {
      if (/\s/.test(src[i])) {
        i++;
        continue;
      }
      if (src[i] === "/" && src[i + 1] === ">") {
        selfClosing = true;
        i++;
        continue;
      }
      if (src[i] === "{") {
        let depth = 0;
        for (; i < src.length; i++) {
          if (src[i] === "{") depth++;
          else if (src[i] === "}" && --depth === 0) break;
        }
        i++;
        spread = true;
        continue;
      }
      const a = /^[^\s=>/]+/.exec(src.slice(i));
      if (!a) {
        i++;
        continue;
      }
      let key = a[0].toLowerCase();
      key = { classname: "class", htmlfor: "for" }[key] || key;
      i += a[0].length;
      let value = true;
      if (src[i] === "=") {
        i++;
        const q = src[i];
        if (q === '"' || q === "'") {
          const end = src.indexOf(q, i + 1);
          value = src.slice(i + 1, end < 0 ? src.length : end);
          i = end < 0 ? src.length : end + 1;
        } else if (q === "{") {
          let depth = 0;
          const s = i;
          for (; i < src.length; i++) {
            if (src[i] === "{") depth++;
            else if (src[i] === "}" && --depth === 0) break;
          }
          i++;
          const inner = src.slice(s + 1, i - 1).trim();
          const lit = /^(["'`])(.*)\1$/s.exec(inner);
          value = lit
            ? lit[2]
            : /^-?\d+$/.test(inner) || /^(true|false)$/.test(inner)
              ? inner
              : { expr: inner };
        } else {
          const v = /^[^\s>]+/.exec(src.slice(i));
          value = v ? v[0] : "";
          i += v ? v[0].length : 0;
        }
      }
      attrs[key] = value;
    }
    i++;
    tokens.push({
      type: closing ? "close" : "open",
      name,
      attrs,
      spread,
      selfClosing,
      at: base + start,
    });
    if (jsx)
      openTags = Math.max(0, openTags + (closing ? -1 : selfClosing ? 0 : 1));
    const lower = name.toLowerCase();
    if (!closing && !selfClosing && (lower === "script" || lower === "style")) {
      const end = src.toLowerCase().indexOf(`</${lower}`, i);
      const body = src.slice(i, end < 0 ? src.length : end);
      if (lower === "style")
        tokens.push({ type: "style", value: body, at: base + i });
      i = end < 0 ? src.length : end;
    }
  }
  flush(i);
  return tokens;
}

const has = (attrs, ...keys) =>
  keys.some(
    (k) => attrs[k] !== undefined && attrs[k] !== false && attrs[k] !== "false",
  );
const literal = (v) => (typeof v === "string" ? v : undefined);
const NON_INTERACTIVE = new Set([
  "div",
  "span",
  "li",
  "p",
  "td",
  "tr",
  "section",
  "article",
  "img",
  "svg",
  "label",
  "header",
  "footer",
  "main",
]);
const EMOJI = /\p{Extended_Pictographic}/u;
const CLAIM = /\b(trusted|loved|used|chosen) by (over |more than )?[\d][\d,.]*\s*(k|m|million|thousand)?\+?/i;
const ARBITRARY = /(^|\s)[\w:-]*-\[-?\d+(\.\d+)?px\]/;

function checkMarkup(src, ext, report) {
  const jsx = JSX.has(ext);
  const tokens = tokenize(src, jsx);
  const ids = new Map();
  const labelFor = new Set();
  const controls = [];
  const stack = [];
  let labelDepth = 0;
  let lastHeading = 0;
  const isDocument = /<html[\s>]/i.test(src);
  let viewport = null;

  for (const t of tokens) {
    if (t.type === "style") {
      checkCss(t.value, report, t.at);
      continue;
    }
    if (t.type === "text") {
      if (CLAIM.test(t.value)) report("unsourced-claim", t.at, `"${t.value.trim().slice(0, 50)}"`);
      if (stack.some((s) => s.hidden)) continue; // aria-hidden text is not announced
      for (const s of stack) if (s.collect) s.text += t.value;
      continue;
    }
    const name = t.name;
    const tag = name.toLowerCase();
    const intrinsic = name === tag || !jsx;
    if (!intrinsic) continue; // JSX components are checked where they are defined
    const a = t.attrs;
    if (t.type === "close") {
      if (tag === "label") labelDepth = Math.max(0, labelDepth - 1);
      const idx = stack.map((s) => s.tag).lastIndexOf(tag);
      if (idx >= 0) for (const s of stack.splice(idx)) finish(s);
      continue;
    }

    if (tag === "html" && ext !== ".vue" && !has(a, "lang") && !t.spread)
      report("html-lang", t.at);
    if (tag === "meta" && literal(a.name) === "viewport") viewport = t;
    if (tag === "img" && !has(a, "alt") && !t.spread) report("img-alt", t.at);
    if (tag === "iframe" && !has(a, "title", "aria-label") && !t.spread)
      report("iframe-title", t.at);
    if (tag === "label" && literal(a.for)) labelFor.add(a.for);
    if (literal(a.id) && !jsx) {
      if (ids.has(a.id))
        report("duplicate-id", t.at, `id "${a.id}" is used more than once`);
      ids.set(a.id, t.at);
    }
    if (ARBITRARY.test(literal(a.class) || ""))
      report("arbitrary-value", t.at, `class "${literal(a.class).match(ARBITRARY)[0].trim()}"`);
    const tabindex = Number(literal(a.tabindex));
    if (tabindex > 0) report("positive-tabindex", t.at);
    const focusable =
      tag === "button" ||
      (tag === "a" && has(a, "href")) ||
      ["input", "select", "textarea"].includes(tag) ||
      tabindex >= 0;
    if (
      focusable &&
      (a["aria-hidden"] === "true" || a["aria-hidden"] === true) &&
      a.inert === undefined
    )
      report("hidden-focusable", t.at);
    if (
      has(a, "onclick") &&
      NON_INTERACTIVE.has(tag) &&
      !(has(a, "role") && a.tabindex !== undefined)
    )
      report("click-non-interactive", t.at);
    if (tag === "a" && !has(a, "href") && !t.spread)
      report("anchor-href", t.at);
    if (tag === "button" && !has(a, "type") && !t.spread)
      report("button-type", t.at);
    if (
      (tag === "dialog" || literal(a.role) === "dialog") &&
      !has(a, "aria-label", "aria-labelledby") &&
      !t.spread
    )
      report("dialog-name", t.at);
    if (["input", "select", "textarea"].includes(tag)) {
      const type = (literal(a.type) || "").toLowerCase();
      if (
        !["hidden", "submit", "button", "reset", "image"].includes(type) &&
        !t.spread &&
        !has(a, "aria-label", "aria-labelledby", "title")
      )
        controls.push({ at: t.at, id: literal(a.id), wrapped: labelDepth > 0 });
    }
    const heading = /^h([1-6])$/.exec(tag);
    if (heading && !jsx) {
      const level = Number(heading[1]);
      if (lastHeading && level > lastHeading + 1)
        report(
          "heading-order",
          t.at,
          `h${lastHeading} is followed by h${level}`,
        );
      lastHeading = level;
    }
    if (tag === "title")
      for (const s of stack) if (s.tag === "svg") s.named = true;
    if (tag === "img" && literal(a.alt))
      for (const s of stack)
        if (s.tag === "button" || s.tag === "a") s.named = true;
    if (tag === "th") for (const s of stack) if (s.tag === "table") s.th = true;
    if (tag === "label" && !t.selfClosing) labelDepth++;

    if (
      t.selfClosing ||
      ["img", "input", "meta", "link", "br", "hr", "source"].includes(tag)
    )
      continue;
    const entry = {
      tag,
      at: t.at,
      attrs: a,
      spread: t.spread,
      text: "",
      collect: false,
      hidden: a["aria-hidden"] === "true" || a["aria-hidden"] === true,
    };
    if (tag === "button" || tag === "a" || /^h[1-6]$/.test(tag))
      entry.collect = true;
    if (tag === "svg" && literal(a.role) === "img") entry.svgImg = true;
    stack.push(entry);
  }
  for (const s of stack.splice(0)) finish(s);

  function finish(s) {
    const text = s.text.replace(/\s+/g, " ").trim();
    if (
      (s.tag === "button" || (s.tag === "a" && has(s.attrs, "href"))) &&
      !s.hidden &&
      !s.spread &&
      !text &&
      !s.named &&
      !has(s.attrs, "aria-label", "aria-labelledby", "title")
    )
      report("button-name", s.at);
    if (s.collect && EMOJI.test(text))
      report("emoji-icon", s.at, `"${text.slice(0, 40)}"`);
    if ((s.tag === "button" || s.tag === "a") && /→\s*$/.test(text))
      report("arrow-cta", s.at, `"${text.slice(0, 40)}"`);
    if (s.collect && /!\s*$/.test(text))
      report("exclamation-copy", s.at, `"${text.slice(0, 40)}"`);
    if ((s.tag === "button" || s.tag === "a") && /[^.]\.\s*$/.test(text) && text.split(" ").length <= 5)
      report("label-period", s.at, `"${text.slice(0, 40)}"`);
    if (s.svgImg && !s.named && !has(s.attrs, "aria-label", "aria-labelledby"))
      report("svg-name", s.at);
    if (s.tag === "table" && !s.th) report("table-headers", s.at);
  }
  for (const c of controls)
    if (!c.wrapped && !(c.id && labelFor.has(c.id)))
      report("control-label", c.at);
  if (isDocument && ext !== ".vue") {
    if (!viewport) report("viewport-missing", 0);
    else if (
      /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0+)?(?![\d.])/i.test(
        literal(viewport.attrs.content) || "",
      )
    )
      report("viewport-zoom", viewport.at);
  }
}

// ---------- CSS ----------
const NAMED = { white: "#ffffff", black: "#000000" };
function parseColor(v, vars) {
  v = v.trim().toLowerCase();
  for (let n = 0; n < 5; n++) {
    const ref = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(v);
    if (!ref) break;
    v = (vars[ref[1]] ?? ref[2] ?? "").trim().toLowerCase();
  }
  if (NAMED[v]) v = NAMED[v];
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(v);
  if (m) {
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  m =
    /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(
      v,
    );
  if (
    m &&
    (m[4] === undefined || parseFloat(m[4]) >= (m[4].endsWith("%") ? 100 : 1))
  )
    return [m[1], m[2], m[3]].map(Number);
  return null;
}
export function contrast(a, b) {
  const lum = (rgb) =>
    rgb
      .map((c) => c / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

function checkCss(css, report, offset = 0) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, (c) =>
    c.replace(/[^\n]/g, " "),
  );
  const vars = {};
  for (const m of clean.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g))
    if (!(m[1] in vars)) vars[m[1]] = m[2].trim();
  const focusVisible = /:focus-visible/.test(clean);
  const reduced = /prefers-reduced-motion/.test(clean);
  let motionAt = -1;
  for (const block of clean.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
    const at = offset + block.index + block[1].length;
    const decls = {};
    for (const d of block[2].matchAll(/([\w-]+)\s*:\s*([^;]+)/g))
      decls[d[1].toLowerCase()] = d[2].trim();
    const outline = decls.outline ?? decls["outline-style"];
    if (outline && /^(none|0)(\s|$)/.test(outline) && !focusVisible)
      report("focus-removed", at);
    const fg = decls.color && parseColor(decls.color, vars);
    const bgRaw = decls["background-color"] ?? decls.background;
    const bg = bgRaw && parseColor(bgRaw, vars);
    if (fg && bg) {
      const size = decls["font-size"] || "";
      const px =
        /([\d.]+)px/.exec(size)?.[1] ??
        (/([\d.]+)r?em/.exec(size)?.[1] * 16 || 0);
      const large =
        px >= 24 ||
        (px >= 18.66 && /bold|[6-9]00/.test(decls["font-weight"] || ""));
      const ratio = contrast(fg, bg);
      if (ratio < (large ? 3 : 4.5))
        report(
          "low-contrast",
          at,
          `${decls.color} on ${bgRaw} is ${ratio.toFixed(2)}:1`,
        );
    }
    const fs = decls["font-size"];
    if (fs) {
      const m = /^([\d.]+)(px|rem|em)$/.exec(fs);
      if (m && (m[2] === "px" ? +m[1] < 12 : +m[1] < 0.75))
        report("tiny-text", at, `font-size ${fs}`);
    }
    if (decls["text-align"] === "justify") report("justified-text", at);
    const transition = decls.transition ?? decls["transition-property"];
    if (transition && /(^|,)\s*all\b/.test(transition))
      report("transition-all", at);
    const animated =
      (decls.animation && !/^none/.test(decls.animation)) ||
      (decls["animation-name"] && decls["animation-name"] !== "none") ||
      (transition && !/^none/.test(transition));
    if (animated && motionAt < 0) motionAt = at;
    const selector = block[1].trim();
    if (/^(800|900|bolder)$/.test(decls["font-weight"] || ""))
      report("heavy-weight", at, `font-weight ${decls["font-weight"]}`);
    const sizePx = (() => {
      const m = /^([\d.]+)(px|rem|em)$/.exec(decls["font-size"] || "");
      return m ? (m[2] === "px" ? +m[1] : +m[1] * 16) : null;
    })();
    if (sizePx !== null && sizePx <= 14 && parseFloat(decls["letter-spacing"]) < 0)
      report("tight-small-text", at, `letter-spacing ${decls["letter-spacing"]} at ${decls["font-size"]}`);
    if (/:hover/.test(selector) && /scale\(/.test(decls.transform || "") ) report("hover-scale", at);
    if (transition && /\b(width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*)\b/.test(transition))
      report("layout-animation", at, `transition ${transition}`);
    const shadow = decls["box-shadow"] || decls["text-shadow"] || "";
    for (const part of shadow.split(/,(?![^(]*\))/)) {
      const color = /(#[0-9a-f]{3,6}\b|rgba?\([^)]*\))/i.exec(part)?.[1];
      const lengths = part.replace(color || "", "").replace(/inset/, "").match(/-?[\d.]+(px|rem|em)?/g) || [];
      const blur = parseFloat(lengths[2] || "0") * (/(r?em)$/.test(lengths[2] || "") ? 16 : 1);
      const rgb = color && parseColor(color.replace(/\s*[,/]\s*[\d.]+%?\s*\)$/, ")").replace(/^rgba/, "rgb"), vars);
      if (rgb && blur >= 8 && Math.max(...rgb) - Math.min(...rgb) >= 60) {
        report("colored-glow", at, part.trim().slice(0, 50));
        break;
      }
    }
    for (const side of ["border-left", "border-right", "border-inline-start", "border-inline-end"]) {
      const v = decls[side] ?? "";
      const w = decls[`${side}-width`] ?? (/^([\d.]+)(px|rem)/.exec(v)?.[0] || "");
      const m = /^([\d.]+)(px|rem)$/.exec(w);
      const px = m ? (m[2] === "rem" ? +m[1] * 16 : +m[1]) : 0;
      if (px >= 2 && !/none|hidden/.test(v)) {
        report("side-stripe", at, `${side} ${w}`);
        break;
      }
    }
    if (+decls["z-index"] >= 1000)
      report("z-index-arms-race", at, `z-index ${decls["z-index"]}`);
    if (
      decls["text-transform"] === "uppercase" &&
      parseFloat(decls["letter-spacing"]) > 0
    )
      report("caps-label", at);
    if (
      /text/.test(
        decls["background-clip"] ?? decls["-webkit-background-clip"] ?? "",
      ) &&
      /gradient/.test(bgRaw ?? decls["background-image"] ?? "")
    )
      report("gradient-text", at);
    const family = decls["font-family"];
    if (family) {
      const first = family
        .split(",")[0]
        .replace(/["']/g, "")
        .trim()
        .toLowerCase();
      if (
        ["inter", "roboto", "arial", "helvetica", "open sans"].includes(first)
      )
        report("default-font", at, `font-family starts with ${first}`);
    }
  }
  const keyframes = clean.search(/@keyframes/);
  if (keyframes >= 0 && motionAt < 0) motionAt = offset + keyframes;
  if (motionAt >= 0 && !reduced) report("reduced-motion", motionAt);
}

// ---------- files and output ----------
function collect(path, out) {
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const name of readdirSync(path).sort())
      if (!SKIP_DIRS.has(name) && !name.startsWith("."))
        collect(join(path, name), out);
  } else if (
    MARKUP.has(extname(path).toLowerCase()) ||
    STYLES.has(extname(path).toLowerCase())
  )
    out.push(path);
  return out;
}

export function checkSource(src, file = "input.html") {
  const ext = extname(file).toLowerCase();
  const findings = [];
  const lineStarts = [0];
  for (let i = 0; i < src.length; i++)
    if (src[i] === "\n") lineStarts.push(i + 1);
  const lineOf = (at) => {
    let lo = 0,
      hi = lineStarts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (lineStarts[mid] <= at) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
  const ignores = new Map();
  src.split("\n").forEach((text, i) => {
    const m = /(?:fieldwork|ui-lib)-ignore\s+([\w\s,-]+?)\s*(?:-->|\*\/|\}|$)/.exec(text);
    if (m)
      for (const id of m[1].split(/[\s,]+/))
        for (const line of [i + 1, i + 2]) ignores.set(`${line}:${id}`, true);
  });
  const report = (rule, at, detail) => {
    const line = lineOf(Math.max(0, at));
    if (ignores.has(`${line}:${rule}`) || ignores.has(`${line}:all`)) return;
    const g = ruleById[rule];
    findings.push({
      rule,
      severity: g.severity,
      category: g.category,
      file,
      line,
      message: g.summary + (detail ? ` (${detail})` : ""),
      fix: g.fix,
      ref: g.ref,
    });
  };
  if (STYLES.has(ext)) checkCss(src, report);
  else checkMarkup(src, ext, report);
  return findings.sort((a, b) => a.line - b.line);
}

export function checkPaths(paths) {
  const files = [];
  const errors = [];
  for (const p of paths) {
    try {
      collect(p, files);
    } catch (e) {
      errors.push(`${p}: ${e.code || e.message}`);
    }
  }
  const findings = [];
  for (const f of files) {
    try {
      findings.push(
        ...checkSource(
          readFileSync(f, "utf8"),
          relative(process.cwd(), f) || f,
        ),
      );
    } catch (e) {
      errors.push(`${f}: ${e.code || e.message}`);
    }
  }
  return { files, findings, errors };
}

export function format(result, style = "text") {
  const { findings, files } = result;
  if (style === "json")
    return JSON.stringify({ files: files.length, findings }, null, 2);
  if (style === "github")
    return findings
      .map(
        (f) =>
          `::${f.severity === "info" ? "notice" : f.severity} file=${f.file},line=${f.line},title=${f.rule}::${f.message}. ${f.fix}`,
      )
      .join("\n");
  if (style === "sarif")
    return JSON.stringify(
      {
        $schema: "https://json.schemastore.org/sarif-2.1.0.json",
        version: "2.1.0",
        runs: [
          {
            tool: {
              driver: {
                name: "fieldwork-check",
                informationUri: "https://github.com/gege010/fieldwork-ui",
                rules: guidelines
                  .filter((g) => g.automated)
                  .map((g) => ({
                    id: g.id,
                    shortDescription: { text: g.summary },
                    help: { text: `${g.why} ${g.fix}` },
                    properties: { category: g.category, ref: g.ref },
                  })),
              },
            },
            results: findings.map((f) => ({
              ruleId: f.rule,
              level: f.severity === "info" ? "note" : f.severity,
              message: { text: f.message },
              locations: [
                {
                  physicalLocation: {
                    artifactLocation: { uri: f.file },
                    region: { startLine: f.line },
                  },
                },
              ],
            })),
          },
        ],
      },
      null,
      2,
    );
  const lines = findings.map(
    (f) =>
      `${f.file}:${f.line}  ${f.severity.padEnd(7)} ${f.rule.padEnd(22)} ${f.message}\n    fix: ${f.fix}`,
  );
  const count = (s) => findings.filter((f) => f.severity === s).length;
  lines.push(
    `${files.length} files checked: ${count("error")} errors, ${count("warning")} warnings, ${count("info")} notes. Static checks only; see fieldwork rules manual for what to verify by hand.`,
  );
  return lines.join("\n");
}

export const failing = (findings, threshold = "warning") =>
  findings.some((f) => SEVERITY[f.severity] >= SEVERITY[threshold]);
