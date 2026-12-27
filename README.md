# Fieldwork

[![CI](https://github.com/gege010/fieldwork-ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/gege010/fieldwork-ui/actions/workflows/ci.yml) · [Releases](https://github.com/gege010/fieldwork-ui/releases) · [TypeScript definitions](dist/index.d.ts) · [Agent guide](llms.txt)

**Build interfaces in React or plain HTML from the same set of components.** Browse the gallery offline, copy a working example, then check your own code for accessibility and design issues.

[![An operations dashboard with a time series, a dark agent conversation and account settings, all built with Fieldwork.](docs/images/screens.png)](#screens)

**[Download the offline gallery](https://github.com/gege010/fieldwork-ui/archive/refs/tags/v2.0.0.zip)** · [React](#react) · [HTML](#html) · [Codex](#codex) · [Claude Code](#claude-code) · [Claude.ai](#claudeai)

## Quick start

| I want to… | Start here |
| :--- | :--- |
| Try a component | Unzip the gallery, open `index.html`, search for `DataGrid` and select **View code**. No build or sign-in. |
| Start with a page | Open one of the [12 screens](#screens) in `html/screens/`. Keep the surrounding folders for styles and interactions. |
| Match an existing brand | Choose a [style](#styles) for type and shape, then a [theme](#themes) for colour. Both support light and dark modes. |
| Work with an agent | Install the [shared skill](#use-with-an-agent) so your agent can look up one recipe at a time. |
| Review a project | Run the [offline checker](#check-your-interface) against your own files. It reports issues without rewriting code. |

## Browse the gallery

**144 components** in ten collections. Explore the operations, sales, smart home and launch examples, or search by task. If you know a component by another name, try `shadcn sheet` to find Fieldwork’s `Drawer`.

<details>
<summary><strong>Component index</strong> · Expand to browse all 144 HTML fragments</summary>

| Collection | Components |
| :--- | :--- |
| **Data** (19) | [Analytics](html/Analytics.html) · [BarList](html/BarList.html) · [Calendar](html/Calendar.html) · [ColumnChart](html/ColumnChart.html) · [DataGrid](html/DataGrid.html) · [DataTable](html/DataTable.html) · [DescriptionList](html/DescriptionList.html) · [Funnel](html/Funnel.html) · [Gauge](html/Gauge.html) · [Heatmap](html/Heatmap.html) · [ItemList](html/ItemList.html) · [Leaderboard](html/Leaderboard.html) · [LevelMeter](html/LevelMeter.html) · [Metric](html/Metric.html) · [Ruler](html/Ruler.html) · [StatCard](html/StatCard.html) · [StatStrip](html/StatStrip.html) · [Timeline](html/Timeline.html) · [TrendChart](html/TrendChart.html) |
| **Controls** (29) | [Button](html/Button.html) · [ButtonGroup](html/ButtonGroup.html) · [Checkbox](html/Checkbox.html) · [CheckboxGroup](html/CheckboxGroup.html) · [Combobox](html/Combobox.html) · [DatePicker](html/DatePicker.html) · [DateRangePicker](html/DateRangePicker.html) · [Field](html/Field.html) · [FileUpload](html/FileUpload.html) · [InputGroup](html/InputGroup.html) · [MultiSelect](html/MultiSelect.html) · [OtpField](html/OtpField.html) · [PasswordField](html/PasswordField.html) · [PromptBox](html/PromptBox.html) · [RadioCards](html/RadioCards.html) · [RadioGroup](html/RadioGroup.html) · [SearchBar](html/SearchBar.html) · [SearchList](html/SearchList.html) · [SegmentedControl](html/SegmentedControl.html) · [Select](html/Select.html) · [Slider](html/Slider.html) · [Stepper](html/Stepper.html) · [Switch](html/Switch.html) · [Textarea](html/Textarea.html) · [ThemeSwitcher](html/ThemeSwitcher.html) · [TimePicker](html/TimePicker.html) · [Toggle](html/Toggle.html) · [ToggleGroup](html/ToggleGroup.html) · [Toolbar](html/Toolbar.html) |
| **Navigation** (24) | [Accordion](html/Accordion.html) · [ActionMenu](html/ActionMenu.html) · [AlertDialog](html/AlertDialog.html) · [Breadcrumbs](html/Breadcrumbs.html) · [CommandPalette](html/CommandPalette.html) · [ContextMenu](html/ContextMenu.html) · [Dialog](html/Dialog.html) · [Drawer](html/Drawer.html) · [ExitThisPage](html/ExitThisPage.html) · [HoverCard](html/HoverCard.html) · [InPageNavigation](html/InPageNavigation.html) · [LanguageSelector](html/LanguageSelector.html) · [Link](html/Link.html) · [Menu](html/Menu.html) · [Menubar](html/Menubar.html) · [NavigationMenu](html/NavigationMenu.html) · [Pagination](html/Pagination.html) · [Popover](html/Popover.html) · [Sidebar](html/Sidebar.html) · [SkipLink](html/SkipLink.html) · [Steps](html/Steps.html) · [Tabs](html/Tabs.html) · [TaskList](html/TaskList.html) · [Tooltip](html/Tooltip.html) |
| **Feedback** (14) | [Alert](html/Alert.html) · [Avatar](html/Avatar.html) · [AvatarGroup](html/AvatarGroup.html) · [Badge](html/Badge.html) · [Banner](html/Banner.html) · [EmptyState](html/EmptyState.html) · [ErrorSummary](html/ErrorSummary.html) · [PhaseBanner](html/PhaseBanner.html) · [Progress](html/Progress.html) · [Skeleton](html/Skeleton.html) · [Spinner](html/Spinner.html) · [Toast](html/Toast.html) · [Toaster](html/Toaster.html) · [WarningText](html/WarningText.html) |
| **Layout** (11) | [AspectRatio](html/AspectRatio.html) · [Card](html/Card.html) · [Carousel](html/Carousel.html) · [CodeWindow](html/CodeWindow.html) · [Direction](html/Direction.html) · [Resizable](html/Resizable.html) · [ScrollArea](html/ScrollArea.html) · [Separator](html/Separator.html) · [SpecList](html/SpecList.html) · [Sticker](html/Sticker.html) · [Ticket](html/Ticket.html) |
| **Marketing** (18) | [CallToAction](html/CallToAction.html) · [CaseStudy](html/CaseStudy.html) · [Comparison](html/Comparison.html) · [ContentSection](html/ContentSection.html) · [Faq](html/Faq.html) · [FeatureList](html/FeatureList.html) · [FeatureSpotlight](html/FeatureSpotlight.html) · [Footer](html/Footer.html) · [Header](html/Header.html) · [Hero](html/Hero.html) · [Integrations](html/Integrations.html) · [LogoCloud](html/LogoCloud.html) · [Newsletter](html/Newsletter.html) · [PlanSwitcher](html/PlanSwitcher.html) · [Pricing](html/Pricing.html) · [Quote](html/Quote.html) · [Team](html/Team.html) · [Testimonials](html/Testimonials.html) |
| **Charts** (9) | [BarChart](html/BarChart.html) · [CategoryBar](html/CategoryBar.html) · [ComboChart](html/ComboChart.html) · [Distribution](html/Distribution.html) · [DonutChart](html/DonutChart.html) · [LineChart](html/LineChart.html) · [ProgressCircle](html/ProgressCircle.html) · [SparkLine](html/SparkLine.html) · [Tracker](html/Tracker.html) |
| **Content** (7) | [CodeBlock](html/CodeBlock.html) · [Icon](html/Icon.html) · [IconList](html/IconList.html) · [Identifier](html/Identifier.html) · [Kbd](html/Kbd.html) · [Prose](html/Prose.html) · [SummaryBox](html/SummaryBox.html) |
| **Conversation** (7) | [ApprovalCard](html/ApprovalCard.html) · [Attachment](html/Attachment.html) · [Conversation](html/Conversation.html) · [Marker](html/Marker.html) · [Message](html/Message.html) · [Questionnaire](html/Questionnaire.html) · [Trace](html/Trace.html) |
| **Forms** (6) | [AuthForm](html/AuthForm.html) · [ContactForm](html/ContactForm.html) · [CookieBanner](html/CookieBanner.html) · [Feedback](html/Feedback.html) · [Fieldset](html/Fieldset.html) · [InputMask](html/InputMask.html) |

</details>

<details>
<summary>Preview the four gallery examples</summary>

![Four example screens from the gallery in the Studio style: an operations overview, a sales dashboard with a dot column chart, goal gauge, funnel and heatmap, a smart home panel with an energy chart, thermostat stepper and battery level, and a launch page with a prompt box, booking search, ticket and spec list.](docs/images/boards.png)

</details>

<details>
<summary>Preview the gallery: the Studio style, filtered to the date picker with its calendar open</summary>

![The gallery in the Studio style: the bottom of the opening dashboard, then the catalogue filtered to DatePicker with its December calendar open.](docs/images/gallery.png)

</details>

## Screens

| Screen | What it shows |
| --- | --- |
| [dashboard](html/screens/dashboard.html) | Navigation, key figures, a multi-series chart, uptime and a table you can filter, sort and select |
| [settings](html/screens/settings.html) | Profile fields, alert choices, appearance and account deletion |
| [sign-in](html/screens/sign-in.html) | Email and password, single sign-on and password recovery |
| [landing](html/screens/landing.html) | A product page from announcement to contact form |
| [agent-chat](html/screens/agent-chat.html) | Messages, the steps an agent took and a request for approval |
| [pricing](html/screens/pricing.html) | Switch billing period and compare plans |
| [sign-up](html/screens/sign-up.html) | Create an account with a link back to login |
| [forgot-password](html/screens/forgot-password.html) | Request a password reset link |
| [contact](html/screens/contact.html) | Contact support or answer a common question |
| [application](html/screens/application.html) | Public service task list, scheduled days and form |
| [report](html/screens/report.html) | Inspect an area series, distribution and notes |
| [journal](html/screens/journal.html) | Editorial landing with featured stories and subscription |

`node cli.mjs screens dashboard` prints the JSX and `--html` prints the HTML page with relative asset links. The names, figures and quotes are samples: replace them before you publish.

## Use in your app

### React

```sh
npm install git+https://github.com/gege010/fieldwork-ui.git#v2.0.0
```

```tsx
import { Analytics, Button } from '@gege010/fieldwork'
import '@gege010/fieldwork/style.css'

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

Copy [style.css](src/style.css) and a [fragment](html/) into your site. For interactive parts such as dialogs, tabs, menus, tables and search, load [html-behavior.js](html-behavior.js) once. Skip this script on React components.

```html
<link rel="stylesheet" href="./style.css">
<div class="ul-kit">
  <button class="ul-button" type="submit">Save changes</button>
</div>
```

Wire actions to your app. `Questionnaire` sends a `ul-answers` event when it is finished, and `Toaster` shows a message for each `ul-toast` event:

```js
document.dispatchEvent(new CustomEvent("ul-toast", { detail: { title: "Report saved" } }))
```

When repeating fragments, update IDs and their ARIA references. Give each radio group its own `name`.

## Use with an agent

The [shared skill](skills/fieldwork/SKILL.md) tells agents what to deliver, which choices they can make on their own (components, theme, tokens, copy) and how to verify the work with `check` before they report back. The plugins need no MCP server or separate API key. They do **not** install the React package in your app.

### Codex

Run in your terminal:

```sh
codex plugin marketplace add gege010/fieldwork-ui
codex plugin add fieldwork@gege010-fieldwork
codex plugin list --marketplace gege010-fieldwork --json
```

Start a new session and select `fieldwork` from the `$` picker. Try:

```text
$fieldwork Add a sortable orders table. Check negative totals, empty results and mobile layout.
```

### Claude Code

Run these commands inside Claude Code, then start a fresh session or reload plugins:

```text
/plugin marketplace add gege010/fieldwork-ui
/plugin install fieldwork@gege010-fieldwork
```

```text
/fieldwork:fieldwork Build a weekly report with a trend chart and a sortable table.
```

### Claude.ai

[Download fieldwork.zip](https://github.com/gege010/fieldwork-ui/releases/download/v2.0.0/fieldwork.zip) and upload it as a custom skill in a workspace with skills enabled. Enable it and ask “Use fieldwork to make a self-contained HTML artifact for a weekly report.” No GitHub connection required.

## Styles

![The same dashboard in Field, Studio, Soft, Bold, Editorial and Playful.](docs/images/styles.png)

A style decides how the kit feels: the typefaces, how round the corners are, whether panels have borders, rings or hard shadows, how surfaces are layered and how controls move. A theme only decides colour, so every style works with every theme.

| Style | Feels like | Pairs with |
| --- | --- | --- |
| `field` (default) | Survey notebook. Condensed instrument headings, ruled data, hatched empty states. | `fieldwork` |
| `studio` | Quiet product UI. Geist, hairline rings instead of borders, graphite buttons, pill tabs. | `studio` |
| `soft` | Frosted layers over a light haze. Rounded pills, diffuse tinted shadows, Plus Jakarta Sans. | `aurora` |
| `bold` | Poster print. Thick ink outlines, hard offset shadows, signal yellow highlights, Space Grotesk. | `poster` |
| `editorial` | Magazine page. Fraunces headlines over Geist text, fine rules, no shadows. | `press` |
| `playful` | Chunky and friendly. Pressable buttons with a solid base, big radii, Bricolage Grotesque. | `playground` |

```tsx
import '@gege010/fieldwork/style.css'
import '@gege010/fieldwork/themes.css'
import '@gege010/fieldwork/styles.css'

<main className="ul-kit" data-ul-style="bold" data-ul-theme="poster">…</main>
```

Load the three stylesheets in that order. `styles.css` loads its fonts from `fonts/`, so copy that folder next to `src/` when you serve the CSS yourself. Each style is a set of tokens such as `--ul-stroke`, `--ul-radius-lg`, `--ul-surface`, `--ul-blur`, `--ul-button-fill` and `--ul-press`, plus a few rules for parts that change shape. Override any of them on `.ul-kit`. `node cli.mjs styles` lists the styles and `node cli.mjs styles soft` shows one with its markup.

## Themes

Each preset is a set of `--ul-*` colour tokens chosen for a kind of product, and every one passes WCAG AA contrast in light and dark. Two tests enforce it: one checks the token pairs, and the other measures selected rendered text across 108 style, theme and mode combinations in Chrome. These checks do not certify an entire interface.

![The nine presets in a grid, alternating light and dark: fieldwork, ledger, clinic, workshop, playground, press, studio, aurora and poster, each with a figure, a primary button and a status badge.](docs/images/themes.png)

| Preset | Made for |
| --- | --- |
| `fieldwork` (default) | Reports, research tools and field data |
| `ledger` | Finance, invoicing and back-office tables |
| `clinic` | Health, booking and public services |
| `workshop` | Developer tools, admin consoles and build dashboards |
| `playground` | Learning, family and community apps |
| `press` | Publishing, documentation and long reading |
| `studio` | Developer tools, admin panels and SaaS dashboards |
| `aurora` | Consumer apps, wellness and creative tools |
| `poster` | Launches, portfolios and campaign pages |

```tsx
import '@gege010/fieldwork/style.css'
import '@gege010/fieldwork/themes.css'

<main className="ul-kit" data-ul-theme="clinic" data-theme="dark">…</main>
```

`node cli.mjs themes clinic --css` prints the tokens to paste into your own stylesheet, and `--json` prints them in the Design Tokens Community Group (DTCG) JSON format. Presets use fonts already on the device and fall back cleanly when a family is missing.

## Check your interface

`check` reads HTML, JSX/TSX, Vue, Svelte, Astro and CSS files and reports 39 rules: missing labels and alt text, icon-only buttons, clickable divs, removed focus outlines, low contrast in CSS, blocked zoom, skipped headings, animation without reduced-motion handling, and common template tells such as tracked all-caps labels, gradient text and coloured side stripes. It needs no network, browser or API key, and it never changes files.

![Terminal output of the checker on a TSX file and a CSS file: two errors and two warnings, each with the rule, the line and the fix.](docs/images/check.png)

```sh
node cli.mjs check src/                 # text report
node cli.mjs check src/ --format=sarif  # GitHub code scanning
node cli.mjs check src/ --format=github # inline annotations in Actions
node cli.mjs rules manual               # what to verify by hand
```

It exits with 0 when clean, 2 when it finds errors or warnings (change with `--fail-on`), and 1 when a path cannot be read. Silence one finding with a `fieldwork-ignore RULE` comment on the line or the line before. Each finding names the fix and the WCAG criterion or reason. A clean run does not prove a page is accessible: it cannot test focus order, screen reader output or layouts at real widths, so `rules manual` lists those checks.

## CLI

With Node 22, run the CLI in a clone without installing dependencies:

```sh
git clone https://github.com/gege010/fieldwork-ui.git
cd fieldwork-ui
node cli.mjs search analytics
node cli.mjs show Dialog
node cli.mjs screens dashboard
node cli.mjs html Accordion
node cli.mjs refs tremor chart
node cli.mjs refs tailark hero
node cli.mjs themes ledger --css
node cli.mjs styles soft
node cli.mjs check html/
```

In an app with the package installed, replace `node cli.mjs` with `./node_modules/.bin/fieldwork`.

### Finding familiar patterns

`search`, `show` and `html` use the 144 local components. `refs` searches **502 external references** from eight libraries. They are links, not bundled components, and nothing is installed from them. Check each source's license, variant and dependencies before use.

Try `node cli.mjs search shadcn sheet` for Drawer or `node cli.mjs refs tailark dusk-landing-1` for landing page leads. The gallery also recognizes provider terms. In `refs`, `local` names a Fieldwork recipe. `match` distinguishes a normalized name (`name`), a starting point (`related`) and a whole page (`screen`). A name match is not API compatibility. Many variants share one recipe: this does **not** reproduce 502 designs.

### Before deploying

Connect example POST routes to your backend before deployment. The gallery prevents submission. CookieBanner does not store consent. InputMask groups numeric codes on blur, not arbitrary patterns. ExitThisPage is a basic no-referrer HTTPS link, not a full emergency exit system: no keyboard shortcut, no history erasure, and Back can return to this page. Replace the destination and test your safety flow. The report uses sample data, and Calendar shows events, not a date selector.

| Source | Entries | Best for | License |
| --- | --- | --- | --- |
| [Tailark OSS](https://tailark.com/docs/quick-setup) | 160 | Marketing sections | See source |
| [shadcn/ui](https://ui.shadcn.com/docs/components) | 66 | React and Tailwind app parts | See source |
| [Basecoat](https://basecoatui.com/) | 66 | shadcn-style parts without React | See source |
| [Coss UI](https://coss.com/ui) | 56 | Base UI based app parts | See source |
| [Tremor](https://www.tremor.so/docs/getting-started/installation) | 40 | Charts and dashboards | See source |
| [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) | 30 | Keyboard and focus behaviour for complex widgets | MIT |
| [GOV.UK Design System](https://design-system.service.gov.uk/components/) | 37 | Forms, errors and plain-language patterns tested with users | MIT code, OGL content |
| [U.S. Web Design System](https://designsystem.digital.gov/components/overview/) | 47 | Accessible public-service components | CC0 code |

Fieldwork borrows ideas, not code, from these: the step and summary-list patterns echo GOV.UK and USWDS, the segmented control follows the radio-group semantics Radix documents, and the error-summary rule comes from GOV.UK.

## Development

Use Node 22, npm, Python 3 and Chrome. Set `CHROME` if the executable is outside `/usr/bin/google-chrome`.

```sh
npm ci
npm test
npm run browser
python3 package-skill.py   # optional: builds fieldwork.zip locally
```

Each component lives in `src/components/<Name>.tsx` and is exported from `src/index.ts`. `npm test` type-checks the sources, bundles them into `dist/index.js` and a single `dist/index.d.ts`, rebuilds the fragments, gallery and catalog, and checks theme contrast. Commit the regenerated `dist`, `html`, `index.html`, `themes.css` and `catalog.json`: the plugin, CLI, gallery and git-tag installs use them without a build, and CI fails if they are out of date. `fieldwork.zip` is not committed. Pushing a `v*` tag runs the tests and attaches a fresh `fieldwork.zip` to the GitHub release. Review changes to [examples.json](examples.json) before building: the build runs its JSX. Browser tests cover layout, sorting, keyboard tabs, filtering, dialogs and themes in Chrome. They do not certify accessibility or cross-browser support.


## Names

**Migrating from 1.x:** Replace `@gege010/ui-lib` in dependencies and imports (including CSS) with `@gege010/fieldwork`. Update scripts to call `fieldwork`, then refresh your lockfile. Re-add the marketplace as `gege010-fieldwork` and install the plugin under its new identifier. Component exports, `.ul-kit` and `--ul-*` tokens are unchanged. Existing `ui-lib-ignore` comments still work; use `fieldwork-ignore` for new code.

| Where | Identifier |
| --- | --- |
| npm package | `@gege010/fieldwork` |
| GitHub repository | `gege010/fieldwork-ui` |
| Plugin marketplace (Codex and Claude Code) | `gege010-fieldwork` |
| CLI | `fieldwork` |
| Plugin | `fieldwork@gege010-fieldwork` |
| Agent skill | `fieldwork` |

## Credits

Fieldwork's checker rules for heavy weights, tight small text, hover scaling, layout animation, coloured glows, hype punctuation, label periods, unsourced claims and off-scale values, its 4px spacing grid and the skill's "swap the product name" test are adapted from the slop signs in [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The error-summary rule follows the [GOV.UK Design System](https://design-system.service.gov.uk/components/error-summary/). No code from either project is included.

The visual direction in 1.3 follows ideas, not code, from three skills:

- [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0): tinted neutrals in place of pure white, a committed accent band, a 1.25 type scale, exponential ease-out, and the side-stripe rule.
- [taste](https://github.com/Leonxlnx/taste-skill) (MIT): a heading face with its own width, copy written before layout, and one treatment per set.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT): 44px touch targets, the 16px base and the priority order of accessibility before style.

The styles in 1.4 bundle five fonts under the [SIL Open Font License 1.1](https://openfontlicense.org/), each with its licence file in `fonts/`: [Geist](https://github.com/vercel/geist-font), [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans), [Space Grotesk](https://github.com/floriankarsten/space-grotesk), [Fraunces](https://github.com/undercasetype/Fraunces) and [Bricolage Grotesque](https://github.com/ateliertriay/bricolage). The files come from the Fontsource packages.

---

[Agent instructions](AGENTS.md) · [CLI reference](llms.txt) · [Catalog](catalog.json) · [Releases](https://github.com/gege010/fieldwork-ui/releases)
