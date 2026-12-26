# Fieldwork

38 React components with TypeScript types and matching HTML examples, six theme presets, and a static checker for accessibility and design problems. Browse them offline, copy a snippet, or let Codex and Claude build with them and check the result.

[Gallery](#browse-the-gallery) · [Codex](#codex) · [Claude Code](#claude-code) · [Claude.ai](#claudeai) · [React](#react) · [HTML](#html) · [Themes](#themes) · [Check](#check-your-interface) · [CLI](#cli)

Fieldwork is the kit's name. The install identifiers below keep their original spelling so existing commands keep working:

| Where | Identifier |
| --- | --- |
| npm package | `@gege010/ui-lib` |
| GitHub repository | `gege010/ui-lib` |
| Plugin marketplace (Codex and Claude Code) | `gege010-ui` |
| Plugin | `fieldwork` |
| Agent skill | `ui-lib` |

![Fieldwork sample report: a two-week request trend in light mode and a channel breakdown with a switch and export button in dark mode.](docs/images/fieldwork.png)

## Browse the gallery

[Download the source ZIP](https://github.com/gege010/ui-lib/archive/refs/tags/v1.3.0.zip), unzip it and open `index.html` in your browser. Search by task, switch theme presets and dark mode, and expand **View code** for JSX and HTML. The gallery uses sample data and runs without a build step.

| Collection | Components |
| --- | --- |
| Data | [Analytics](html/Analytics.html), [TrendChart](html/TrendChart.html), [Metric](html/Metric.html), [BarList](html/BarList.html), [DataTable](html/DataTable.html), [Timeline](html/Timeline.html), [DescriptionList](html/DescriptionList.html) |
| Controls | [Button](html/Button.html), [Field](html/Field.html), [Textarea](html/Textarea.html), [Select](html/Select.html), [Checkbox](html/Checkbox.html), [RadioGroup](html/RadioGroup.html), [Switch](html/Switch.html), [SearchList](html/SearchList.html), [SegmentedControl](html/SegmentedControl.html), [Slider](html/Slider.html) |
| Navigation | [Tabs](html/Tabs.html), [Breadcrumbs](html/Breadcrumbs.html), [Dialog](html/Dialog.html), [Accordion](html/Accordion.html), [Menu](html/Menu.html), [Pagination](html/Pagination.html), [Steps](html/Steps.html) |
| Feedback | [Avatar](html/Avatar.html), [Badge](html/Badge.html), [Alert](html/Alert.html), [Progress](html/Progress.html), [EmptyState](html/EmptyState.html), [Skeleton](html/Skeleton.html), [Toast](html/Toast.html) |
| Marketing | [Header](html/Header.html), [Hero](html/Hero.html), [FeatureList](html/FeatureList.html), [Pricing](html/Pricing.html), [Quote](html/Quote.html), [CallToAction](html/CallToAction.html), [Footer](html/Footer.html) |

<details>
<summary>Preview the gallery: find an email field and inspect its code</summary>

![Gallery filtered to text controls, with the JSX and HTML for a work email field expanded.](docs/images/gallery.png)

</details>

## Use with an agent

The [shared skill](skills/ui-lib/SKILL.md) helps agents choose components that fit your existing styles. The plugins need no MCP server or separate API key. They do **not** install the React package in your app.

### Codex

Run in your terminal:

```sh
codex plugin marketplace add gege010/ui-lib
codex plugin add fieldwork@gege010-ui
codex plugin list --marketplace gege010-ui --json
```

Start a new session and select `ui-lib` from the `$` picker. Try:

```text
$ui-lib Add a sortable orders table. Check negative totals, empty results and mobile layout.
```

### Claude Code

Run these commands inside Claude Code, then start a fresh session or reload plugins:

```text
/plugin marketplace add gege010/ui-lib
/plugin install fieldwork@gege010-ui
```

```text
/fieldwork:ui-lib Build a weekly report with a trend chart and a sortable table.
```

### Claude.ai

[Download ui-lib.zip](https://github.com/gege010/ui-lib/releases/download/v1.3.0/ui-lib.zip) and upload it as a custom skill in a workspace with skills enabled. Enable it and ask “Use ui-lib to make a self-contained HTML artifact for a weekly report.” No GitHub connection required.

## Use in your app

### React

```sh
npm install git+https://github.com/gege010/ui-lib.git#v1.3.0
```

```tsx
import { Analytics, Button } from '@gege010/ui-lib'
import '@gege010/ui-lib/style.css'

export function Report({series, refresh}: {series: {label:string; value:number}[]; refresh:()=>void}) {
  return <main className="ul-kit" data-theme="dark">
    <Analytics label="Requests" data={series} />
    <Button onClick={refresh}>Refresh</Button>
  </main>
}
```

Import the stylesheet once. Remove `data-theme="dark"` for light mode. Override `--ul-accent`, `--ul-on`, `--ul-radius`, `--ul-gap`, `--ul-font` (body text) and `--ul-font-display` (headings, buttons and figures) on `.ul-kit` to match your design. The default theme uses only fonts already on the device. Check contrast in both themes.

<details>
<summary>React compatibility and data requirements</summary>

- ESM, tested with React 19. React 18.3 is a peer target. Keep callbacks inside a client boundary in server-component frameworks.
- Use equally spaced, ordered, finite observations for trends and nonnegative values for bars. Match row widths to table headers. Tables sort in the browser without virtualization.
- Use trusted link destinations. Edit English fallback strings in source if needed. See the [type declarations](dist/index.d.ts) for all props.

</details>

### HTML

Copy [style.css](src/style.css) and a [fragment](html/) into your site. For dialogs, tabs, sortable tables and search, load [html-behavior.js](html-behavior.js) once. Skip this script on React components.

```html
<link rel="stylesheet" href="./style.css">
<div class="ul-kit">
  <button class="ul-button" type="submit">Save changes</button>
</div>
```

Wire actions to your app. When repeating fragments, update IDs and their ARIA references. Give each radio group its own `name`.

## Themes

Each preset is a set of `--ul-*` tokens chosen for a kind of product, and every one passes WCAG AA contrast in light and dark (a test enforces it).

| Preset | Made for |
| --- | --- |
| `fieldwork` (default) | Reports, research tools and field data |
| `ledger` | Finance, invoicing and back-office tables |
| `clinic` | Health, booking and public services |
| `workshop` | Developer tools, admin consoles and build dashboards |
| `playground` | Learning, family and community apps |
| `press` | Publishing, documentation and long reading |

```tsx
import '@gege010/ui-lib/style.css'
import '@gege010/ui-lib/themes.css'

<main className="ul-kit" data-ul-theme="clinic" data-theme="dark">…</main>
```

`node cli.mjs themes clinic --css` prints the tokens to paste into your own stylesheet, and `--json` prints them in the Design Tokens Community Group (DTCG) JSON format. Presets use fonts already on the device and fall back cleanly when a family is missing.

## Check your interface

`check` reads HTML, JSX/TSX, Vue, Svelte, Astro and CSS files and reports 29 rules: missing labels and alt text, icon-only buttons, clickable divs, removed focus outlines, low contrast in CSS, blocked zoom, skipped headings, animation without reduced-motion handling, and common template tells such as tracked all-caps labels and gradient text. It needs no network, browser or API key, and it never changes files.

```sh
node cli.mjs check src/                 # text report
node cli.mjs check src/ --format=sarif  # GitHub code scanning
node cli.mjs check src/ --format=github # inline annotations in Actions
node cli.mjs rules manual               # what to verify by hand
```

It exits with 0 when clean, 2 when it finds errors or warnings (change with `--fail-on`), and 1 when a path cannot be read. Silence one finding with a `ui-lib-ignore RULE` comment on the line or the line before. Each finding names the fix and the WCAG criterion or reason. A clean run does not prove a page is accessible: it cannot test focus order, screen reader output or layouts at real widths, so `rules manual` lists those checks.

### CLI

With Node 22, run the CLI in a clone without installing dependencies:

```sh
git clone https://github.com/gege010/ui-lib.git
cd ui-lib
node cli.mjs search analytics
node cli.mjs show Dialog
node cli.mjs html Accordion
node cli.mjs refs tremor chart
node cli.mjs refs tailark hero
node cli.mjs themes ledger --css
node cli.mjs check html/
```

In an app with the package installed, replace `node cli.mjs` with `./node_modules/.bin/ui-lib`.

`search`, `show` and `html` use the 38 local components. `refs` searches **388 external references**: [Tailark OSS](https://tailark.com/docs/quick-setup) (160), [shadcn/ui](https://ui.shadcn.com/docs/components) (66), [Basecoat](https://basecoatui.com/) (66), [Coss UI](https://coss.com/ui) (56) and [Tremor](https://www.tremor.so/docs/getting-started/installation) (40). These are links, not bundled components. Check each source's license, variant and dependencies before use.

## Development

Use Node 22, npm, Python 3 and Chrome. Set `CHROME` if the executable is outside `/usr/bin/google-chrome`.

```sh
npm ci
npm test
npm run browser
python3 package-skill.py   # optional: builds ui-lib.zip locally
```

Each component lives in `src/components/<Name>.tsx` and is exported from `src/index.ts`. `npm test` type-checks the sources, bundles them into `dist/index.js` and a single `dist/index.d.ts`, rebuilds the fragments, gallery and catalog, and checks theme contrast. Commit the regenerated `dist`, `html`, `index.html`, `themes.css` and `catalog.json`: the plugin, CLI, gallery and git-tag installs use them without a build, and CI fails if they are out of date. `ui-lib.zip` is not committed. Pushing a `v*` tag runs the tests and attaches a fresh `ui-lib.zip` to the GitHub release. Review changes to [examples.json](examples.json) before building: the build runs its JSX. Browser tests cover layout, sorting, keyboard tabs, filtering, dialogs and themes in Chrome. They do not certify accessibility or cross-browser support.

[Agent instructions](AGENTS.md) · [CLI reference](llms.txt) · [Catalog](catalog.json) · [Releases](https://github.com/gege010/ui-lib/releases)
