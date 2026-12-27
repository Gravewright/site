# Gravewright website

The public technical reference and API contracts are synchronized with Gravewright **0.4.6**, commit **d2173212f64d791de31df0c318019e0671b4c98b**. Installation guides use the complete native graphical packages.

[English](README.md) · [Português (Brasil)](README.pt-BR.md)

The **Demo** button opens the original 0.4.6 tabletop with a private Moonfall campaign stored entirely in the visitor’s browser. See [browser architecture and validation](docs/en/browser-instance.md).

Product website for Gravewright, a **universal virtual tabletop**, with English (`index.html`) and Brazilian Portuguese (`pt-br.html`) pages. The public download is **0.4.6 Alpha**. It sends each player only what that player may see and includes a death marker for tokens, languages in packages and a list of what an update breaks. The graphical launcher and optional MCP/ComfyUI workflows remain available. Campaign preparation, clocks, clues, mind maps, PDF mapping and Universal VTT workflows remain available from earlier releases. Groups choose compatible system packages or PDF sheets; game rules belong to the installed system. GitHub Pages serves the generated files at `gravewright.com`; no deployment workflow is included in this repository.

| Available product | Release | Details |
| --- | --- | --- |
| Gravewright VTT | [0.4.6 Alpha](https://github.com/Gravewright/gravewright/releases/tag/v0.4.6) | Complete platform ZIPs with graphical launcher and application files |
| DnD 5e SRD | [0.3.0](https://github.com/Gravewright/marketplace/releases/tag/gravewright.5e-srd-v0.3.0) | One optional system package: 2014/SRD 5.1 and 2024/SRD 5.2.1, character, monster and item sheets, guided creation, map areas and combat automation; requires VTT 0.4.6 |
| Savage Worlds Compatibility Package for Gravewright | [0.2.0](https://github.com/Gravewright/Savage-Worlds-Compatibility-Package-for-Gravewright/releases/tag/v0.2.0) | One free system package with Wild Card, Extra and item sheets, table setup, SWADE automation and three action-deck styles; no compendiums or rulebook text; requires VTT 0.4.6 |
| Translator | [0.1.8](https://github.com/Gravewright/marketplace/releases/tag/gravewright.translator-v0.1.8) | English, Brazilian Portuguese and Spanish interface catalogs, plus an API for extension translations |

The main page leads with the universal VTT and its shared tools. The DnD sheet and compendium images remain in an optional system example, collapsed by default near the extensions section. PDF and system sheets are presented as choices; no particular ruleset is required by the platform.

The [Savage Worlds compatibility package](https://github.com/Gravewright/Savage-Worlds-Compatibility-Package-for-Gravewright) appears alongside the DnD example, with repository and **0.2.0** release links in both website languages. Install the complete package from **Systems** and select it for your table. Sheets, templates, assets and automation stay together in the system package; the GM advances combat from the table. Users create their own campaign content; English is built in, and Portuguese/Spanish use the official Translator module.

DnD 5e SRD 0.3.0 includes 2,536 item entries and 647 monsters. It brings new character, monster and item sheets, monsters with action buttons, spell areas on the map and one rules edition for the whole table. It requires Gravewright 0.4.6 or newer. Install it from Systems, select it in the table’s Extensions and check the edition under Settings → System → Customize. Compendium content is in English.

On VTT 0.4.0, installed languages are available outside tables immediately;
the GM enables Translator per table in Settings → Extensions. Package updates
keep one version per ID and move tables using the old version to its replacement.
Older-host installation and validation instructions remain version-specific.

## Editorial design and interaction contract

The homepage uses the genuine Moonfall capture, an installation-free demo entry,
a wide Smart Object composition, switchable real procedural media, campaign
preparation and optional packages. Downloads follow the guides. The desktop
container reaches 1440px; reading columns remain limited to 800px. System Georgia
headlines add editorial character without downloading a font. Gold highlights
primary actions and Alpha information; the repeating grid and scroll reveals
have been removed.

`content/presentation.mjs` owns the new English/Portuguese editorial copy.
`scripts/components.mjs` renders the full, always-open Alpha notice on both homes,
before platform links, and on first-session, installation, launcher, backup and
upgrade guides. Do not collapse it or remove the recommendation against long
campaigns. Version and package links still come from `content/site.mjs`.

The knowledge hubs link directly to existing topic routes. Sidebar groups use
native disclosures, the active article's group stays open, and narrow layouts
include an article contents disclosure. Code blocks are keyboard-scrollable;
search remains local and accent-insensitive. Language links retain the article
and use the matching heading position when possible. No snapshot, SDK version,
example code or ZIP was refreshed for the visual change.

The implementation applies Emil Kowalski's
[design engineering](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng),
[animate](https://github.com/emilkowalski/skills/tree/main/skills/animate) and
[animation review](https://github.com/emilkowalski/skills/tree/main/skills/review-animations)
skills. No animation library is shipped.

| Before | After | Why |
| --- | --- | --- |
| 680ms scroll reveals and opening animations | Static reading content; 180ms pointer-driven media change | Keep information visible and feedback immediate |
| Whole technical panel in the opening | One demo action, one download action, complete Alpha notice | Give the map and product explanation priority |
| Repeated dark cards | Editorial columns, open lists and purposeful disclosures | Distinguish product exploration from reference reading |
| Static product imagery only | A separate illustrated tabletop with moving tokens and a D20 | Evoke a turn at the table without altering authentic screenshots |
| Faint lighting that ended before visitors noticed it | Visible light shafts and haze that move while the section is on screen, with pause controls | Keep the atmosphere perceptible without moving reading content |

Menu and button feedback use interruptible CSS transitions; media selection uses
cancelable Web Animations. Keyboard actions are immediate. Reduced motion removes
movement, and touch does not receive hover animations. The small head script
selects enhanced navigation before first paint to prevent the no-JS layout from
jumping. With JavaScript disabled, the complete navigation and both media panels
remain available.

Section links scroll smoothly after a click or tap using native CSS scrolling,
with browser-controlled timing and the fixed header offset. URLs and history
keep their native behavior; keyboard navigation and reduced motion stay immediate.

The illustrative tabletop makes one finite move when it first enters view.
“Play a turn” moves the party and rolls a local D20 (1–20); it does not modify
the browser demo or a campaign. Transforms and opacity animate, using interruptible
700ms CSS transitions (the explanatory scene has a longer budget than UI),
with the shared ease-in-out/ease-out curves and 60/100ms token delays. Keyboard
activation and reduced motion settle immediately. Leaving the viewport or hiding
the page finishes the motion; returning does not replay it. Without JavaScript,
the illustration stays visible and the inactive controls remain hidden.
The grid, token centers, destination light and die share the same SVG coordinate
space. Tokens fit inside the 40-unit cells in both formations, and the die stays
inside the eastern room. Browser checks cover grid alignment, overlaps and wall
clearance at all seven supported review widths.
The browser checks cover replay, interruption, result bounds, keyboard, reduced
motion, re-entry and both languages. Motion review: **Approve**. Motion is finite,
interruptible, limited to transform/opacity, and never moves reading content.

Atmospheric lighting is CSS decoration, not a WebGL shader or a change to the
original screenshots. Warm light, cool haze and diagonal shafts drift continuously
over the map while it is visible. They sit above the dark image treatment, below
the caption, and away from the main text. Warm light and shafts use the shared
ease-in-out curve in alternating 12/14-second cycles; haze drifts linearly over
16 seconds. Staggered negative delays start the fields in motion immediately
instead of spending the first seconds at the slow end of the curve.
Only opacity and transform animate. Mobile retains the warm light
and shafts at lower intensity; the final invitation uses one warm field.
The tabletop destination halo uses interruptible 200ms ease-out transitions.
“Pause effects” controls beside the map caption and final invitation pause/resume
all ambient layers together, including from the keyboard, without restarting
their phase. Offscreen sections, hidden tabs and page exit pause automatically.
Reduced motion and no-JS retain static lighting with inactive controls hidden.
Observers and global listeners are disconnected on page exit and restored for
browser back/forward cache navigation. No runtime dependency, canvas, animated
filter, cursor tracking or per-frame JS is used.
Run `scripts/test-atmosphere.py --browser /path/to/chromium` against the local
preview to verify visible movement beyond five seconds, synchronized pause/resume,
offscreen suspension, lifecycle events and static fallbacks in both languages
at desktop/mobile widths. Captures and results are written to ignored
`test-results/atmosphere/`.

Run `scripts/test-site.py --browser /path/to/chromium` with a Python environment
that has Playwright, after `npm run build` and `npm start`. It covers both homes at
1920, 1440, 1280, 1024, 768, 390 and 360px, representative articles at desktop and
mobile widths, Alpha visibility, menu focus, tabs, video, local search, clipboard,
language switching and no-JS reading. Captures and results go only to ignored
`test-results/redesign/`. Native demo verification remains `scripts/test-browser.py`.
These browser tests do not establish Safari/Firefox or real-device compatibility.

## Current release: 0.4.6

Choose the complete graphical package for Windows x64, Linux x64 (AppImage), macOS Apple Silicon or macOS Intel. Keep the launcher next to the application files and prepare the installation there. It supports start/stop, repair, diagnostics and settings; data remains installation-local. The first migration from 0.4.0 requires a complete native package.

Release 0.4.6 sends each player only what that player may see, adds a death marker for tokens with an API for systems and modules, moves every language to packages and lists what an update breaks before installing it. Portuguese and Spanish need Translator 0.1.8. Read [all changes](wiki/en/release-0-4-6.html) and [upgrade and recovery](docs/en/upgrading.html).

Release 0.4.5 adds temporary read-only presentations for chosen players, per-player access to clocks, clues and mind maps, one rules variant for the whole table, notifications for newer modules and systems and continuous compendium scrolling. DnD 5e SRD 0.2.3 requires this version. Read [all changes](wiki/en/release-0-4-5.html) and [upgrade and recovery](docs/en/upgrading.html).

Release 0.4.4 removes the wall-training sample quota shared by a campaign’s maps; confirming a detection keeps the reviewed walls and discards that map’s temporary training data. Read [all changes](wiki/en/release-0-4-4.html) and [upgrade and recovery](docs/en/upgrading.html).

Release 0.4.3 added sample-based wall detection, centerline refinement, individual wall-node editing, explored terrain, optional GM wall collisions, camera following and diagonal token movement. Training calculations run outside the database write lock. See the [0.4.3 changes](wiki/en/release-0-4-3.html).

The new real 0.4.2 video shows both interface modes, campaign/scene rolls, light vision, draggable light/sound radii and proximity volume. It includes the epic instrumental “Crusade” by Kevin MacLeod (CC BY 4.0), with credits, bilingual captions and transcripts. Historical images retain their original version labels; see [media provenance](assets/demo/README.md).

## Current guides and retained features

The homepage groups downloads into three cards: **Windows**, **macOS** and
**Linux**, in the installation section, after the complete Alpha notice.
The macOS card has separate **Apple Silicon** and **Intel** buttons. Native ZIPs contain the full application and matching graphical launcher.
The `-django.zip` is an internal managed-updater payload, not an installation download. The release page provides checksums for every package.

The 0.4.6 reference also covers the workflows introduced in earlier releases:

- [Scenes](wiki/en/scenes.html): create a blank map with a name, color, dimensions and grid choice, and activate scenes for everyone or selected players with identification-color dots.
- [Tabletop controls](wiki/en/tabletop.html): share pointers in each participant's ping color, choose whether to display or share them, configure keyboard shortcuts and add titles to local measurements.
- [Tokens](wiki/en/tokens.html): sharper names and conditions, bars above and below tokens, configurable colors and audiences, name display modes and optional turn indicators.
- [Map Builder](wiki/en/map-builder.html): group objects into layers, align and distribute selections, save reusable campaign objects, paint repeated objects and display activation areas while editing.
- [Smart Objects](wiki/en/smart-objects.html): add behaviors to uploaded artwork, define circular activation areas and control shader parameters with fixed values or typed variables. The complete [shader node example](docs/en/example-blueprint-nodes.html) requires 0.3.3.
- [Player rehearsal](docs/en/map-builder.html): test movement, vision, interaction and area events in a detached map. Behavior tests roll back changes without modifying the live scene; this does not simulate system-specific rules or advance timers.

The home page’s `#release` area presents the current release and links to its local guides. The [campaign manager](docs/en/campaign-management.html), [mind maps](docs/en/mindmaps.html), [clocks](docs/en/clocks.html), [clues](docs/en/clues.html), [journals](docs/en/journals.html), [PDF System](docs/en/pdf-system.html) and linked [Universal VTT](docs/en/universal-vtt.html) workflows introduced in 0.3.2 remain documented. `manager-032`, `mindmap-032`, `journal-032`, `progress-032` and `pdf-032` identify retained 0.3.2 application media in `content/media.json`; they are historical captures, not images of the 0.4.0 interface. The site keeps its universal VTT branding and its optional system examples.

## Map Builder feature and historical media

The current tabletop capture forms the cinematic hero. The browser demo comes next, followed by `#map-builder`, linked directly from the main navigation. It presents building the map, connecting Smart Object nodes and generating a GM-only scene. Updating the linked scene and activating it for players are separate actions. Links lead to the [Map Builder](docs/en/map-builder.html) and [Universal VTT](docs/en/universal-vtt.html) guides.

The featured tabletop, Map Builder and dashboard captures show the 0.4.0 interface using disposable fictional campaigns. Older 0.3.2 feature captures are grouped in a collapsed visual archive with an explicit historical label. `content/media.json` records each file’s actual dimensions, interface language, captions and framing; the image link opens its full size. Earlier 0.3.0 Builder captures and other historical media keep their original files and version labels. A new public download never changes the provenance of an old screenshot.

The build fingerprints CSS and JavaScript URLs from their content hashes on every page, so returning visitors receive the styles and scripts matching the published HTML.

All installation downloads are complete native packages. The Linux AppImage stays inside its platform ZIP alongside the application files. Platform guide links come from `runnerGuides` in the locale content.

## Product wiki and developer documentation

The site includes a product wiki at [`wiki/en/index.html`](wiki/en/index.html), a complete developer reference at [`docs/en/index.html`](docs/en/index.html), and [practical AI guides](docs/en/ai.html). Every page has a Brazilian Portuguese counterpart under `pt-BR/`. The home page links to both audiences. Articles render fully at build time, with a topic sidebar, heading links, source provenance, language switching, related reading and copyable code/prompts. Local full-text search covers both areas and ignores accents; it makes no external API calls.

Product procedures live in `content/wiki.mjs`; AI workflows live in `content/ai-guides.mjs`. `content/wiki-media.json` maps real application screenshots to relevant articles, with captions, alternative text, version and provenance. Full-size images open from their thumbnails. Screenshots can use the English interface with Portuguese captions; their captions identify the interface language. Historical images retain their original version labels. Read [screenshot provenance](assets/wiki/README.md) before replacing them.

The complete technical Markdown is a checked-in snapshot of the public project guides, rather than a runtime GitHub dependency. Select an explicit host checkout at the documented 0.4.6 revision, **d2173212f64d791de31df0c318019e0671b4c98b**. From the site root, verify that checkout and synchronize its committed guides:

```sh
git -C /path/to/gravewright rev-parse HEAD
git -C /path/to/gravewright status --short
npm run sync:docs -- --source /path/to/gravewright
```

The sync command reads the selected checkout's committed HEAD, not pending edits, and copies only its public documentation allowlist. It does not build pages or refresh extension contracts. Review the Markdown/catalog diff, refresh the contract snapshot below when changing the documented host revision, and run `npm test`.

`content/reference/catalog.json` records the source revision and version. Source links point to that revision. `scripts/build-knowledge.mjs` renders the snapshot with `scripts/markdown.mjs`, resolves documentation links to local articles, and generates `knowledge-search.json`, the knowledge manifest and the complete sitemap. Edit source Markdown in the main project first, keep English and Portuguese aligned, and sync again. Review copied guides whenever the public version changes; keep the snapshot version aligned with `publicVersion`.

The 0.4.6 snapshot contains **29 bilingual reference articles (58 Markdown files)**, covering all published English and Portuguese guides in the allowlist. The 30 bilingual wiki articles cover graphical installation, procedural maps, the GM assistant with optional ComfyUI, manual door artwork, campaign preparation and tabletop tools. The nine AI guides include a concrete MCP editing workflow. Compendium-module activation, reusable journal collections, package replacement and downgrade behavior remain documented. Design-direction proposals remain outside the public reference snapshot; no stable public guide is omitted.

The original snapshot bytes remain intact. During rendering, `publicationCopy` aligns historical module packaging wording with the current `AGENTS.md` decision: each new RPG system is one installable package containing its interface, rules, assets and translations. It also updates Map Builder's pre-publication introduction to describe the documented revision. Review these explicit editorial adaptations when syncing newer source guides; API signatures and exact legal notices are preserved.

AI examples explain how to provide repository context, keep systems in one package, use public APIs, protect local data and validate the result. Prompts are plain text for a developer's assistant; the website does not send project data to an AI provider or promise that generated code works.

## Runnable developer examples

Start at [Complete examples by kind](docs/en/examples-index.html). The cookbook has 31 bilingual articles: four complete extension package variants, all 15 SDK mounting surfaces, search/image/compendium contracts, the four Smart Object kinds, both connection kinds and a graph for each of the 49 node types. Each example provides prerequisites, complete code, expected behavior, errors, validation and a contextual AI prompt. The contract reference targets 0.4.6. Existing module/system recipes retain their declared compatible 0.3.0 target where the SDK is unchanged; the Blueprint examples for `requestRoll` and `setQuestStatus` require 0.3.1. The four clock, clue and mind-map node types require 0.3.2, and `shaderControl` requires 0.3.3. Examples do not add a root `kind` field to manifests or confuse installed-system packs with native local catalogs.

`content/examples*.mjs` are the authored sources. `scripts/build-examples.mjs` generates the four package sources, all surface sources and their ZIPs, plus the Blueprint bundle with its license. ZIPs contain the manifest directly at their root. Local **Install from ZIP** can test reviewed code on a disposable host; Marketplace publication uses signed catalog records. No private keys or credentials are included. The language example is deliberately partial. The Django example requires explicit trusted activation; it is not an RPG system companion. Native captures and provenance are in [assets/examples/previews](assets/examples/previews/README.md).

`npm test` works in an independent site checkout. To run the optional surface integration tests against the real host runtime as well:

```sh
GRAVEWRIGHT_SOURCE=/path/to/gravewright node --test scripts/*.test.mjs
```

In PowerShell, set `$env:GRAVEWRIGHT_SOURCE='C:/path/to/gravewright'` before the same `node --test` command. Without an explicit source path, host integration cases are skipped with an explanation; source/syntax, package behavior and Markdown tests still run. These integration tests use the real ModuleRuntime/domain API with a simulated DOM/transport. They complement native installation and browser verification, which the individual guides describe.

The Blueprint bundle includes its own checker; see the download's README and run `uv run --locked python data/blueprint-examples/check-examples.py --host .` from a disposable host checkout after extraction there. It ignores operator `.env`/apps, isolates runtime storage and rejects database queries. It validates every node type and predicts actions, while real target ownership, GM/player permissions and live effects still require the documented Test behavior/playtest flow.

## Implementation tutorials and coverage map

The [implementation tutorial catalog](docs/en/tutorial-index.html) adds **30 bilingual articles** and **22 new source-project ZIPs**, in addition to the existing examples by kind. Start with [your first module](docs/en/tutorial-first-module.html), an [action on an existing sheet](docs/en/tutorial-sheet-module.html), a [journal module](docs/en/tutorial-journal-module.html), or the [complete original system](docs/en/tutorial-complete-system.html). Each project supplies its files, installation and activation steps, input fields, executable actions, observable results, failure handling and an AI adaptation prompt. Guides cover actors, tokens, scenes, items, combat, cards, audio, chat/dice, quests, roll tables, compendiums, files, storage, localization, customization and trusted server integration.

The [extension capability map](docs/en/tutorial-capability-map.html) indexes **221 public domain methods**, **17 original SDK operations** and **15 mounting surfaces**, together with lifecycle, event, asset, storage, modal and translation helpers. It links existing implementation projects where available and the canonical API/domain guides for capabilities introduced in 0.3.2; the earlier 22 projects do not implement every newer method. Map Builder coverage links the **four Smart Object kinds**, both connection kinds and all **49 node types**, including the 0.3.3 shader control, to their complete graph examples. These counts describe the checked-in 0.4.6 contract snapshot and authored catalog, not test results or support for arbitrary feature combinations. The map distinguishes mutable campaign packs, installed system collections and operator-managed local catalogs.

`content/tutorials.mjs` aggregates the authored `content/tutorial-*.mjs` guides and packages. `scripts/build-examples.mjs` materializes the projects under `assets/tutorials/<project-id>/`, with the final manifest at each ZIP root. The complete system composes the existing working actor/token sheet with original item/spell types, stored initiative and three catalog packs in one system ZIP. Language packages activate per table on VTT 0.4.0 and globally on the older hosts used by the original tutorials; each account chooses its language; browser modules activate per campaign; Django packages require explicit owner activation. The distribution guide includes an offline signing helper and synthetic self-test; it does not generate production keys or publish releases. See [licenses and provenance](THIRD_PARTY_NOTICES.md) before reusing a project.

The host contract snapshot is committed in `content/extension-contracts.json`, pinned to **Gravewright 0.4.6**, revision **d2173212f64d791de31df0c318019e0671b4c98b**. The SDK is **1.3.0**, one number for the whole contract. `npm run build` and ordinary `npm test` consume local source and this snapshot; they do not discover a parent host checkout, fetch a remote SDK or require a neighboring repository. Providing `GRAVEWRIGHT_SOURCE` opts into host-dependent integration checks only.

### Refresh the extension contract snapshot explicitly

Refresh this snapshot when changing the documented host revision or its public contracts, not when changing copy or screenshots. Use a separate, explicitly selected host checkout at the intended documented revision. Documentation corrections may follow a release without changing its tag or binaries. Review its public API changes and preserve each example's declared host compatibility. In POSIX set:

```sh
export GRAVEWRIGHT_SOURCE=/path/to/gravewright
export GRAVEWRIGHT_REVISION=d2173212f64d791de31df0c318019e0671b4c98b
```

In PowerShell set the same process-local variables:

```powershell
$env:GRAVEWRIGHT_SOURCE='C:/path/to/gravewright'
$env:GRAVEWRIGHT_REVISION='d2173212f64d791de31df0c318019e0671b4c98b'
```

Save the following JavaScript as `data/site-maintenance/update-extension-contracts.mjs` inside the explicitly selected host checkout, outside the published site directory. Replace the revision explicitly when documenting another release. It reads committed bytes rather than attributing pending host edits to a commit, writes only the site contract snapshot and does not change global Git configuration:

```javascript
import {execFileSync} from "node:child_process";
import {writeFile} from "node:fs/promises";
import {resolve} from "node:path";
if (!process.env.GRAVEWRIGHT_SOURCE || !process.env.GRAVEWRIGHT_REVISION) {
  throw new Error("Set GRAVEWRIGHT_SOURCE and GRAVEWRIGHT_REVISION explicitly.");
}
const source = resolve(process.env.GRAVEWRIGHT_SOURCE);
const git = (...args) => execFileSync("git", ["-c", "safe.directory=" + source.replaceAll("\\", "/"), "-C", source, ...args], {encoding:"utf8", maxBuffer:8*1024*1024});
const revision = git("rev-parse", "--verify", process.env.GRAVEWRIGHT_REVISION + "^{commit}").trim();
const committed = path => git("show", revision + ":" + path);
const hostVersion = committed("pyproject.toml").match(/^version\s*=\s*"([^"]+)"/m)?.[1];
if (!hostVersion) throw new Error("The committed host project has no version.");
const registry = JSON.parse(committed("gravewright/modules/contracts/registry.json"));
const frontend = JSON.parse(committed("gravewright/modules/contracts/frontend.json"));
const snapshot = {hostVersion, sourceRevision:revision, frontend, operations:registry.operations, surfaces:registry.domains, events:registry.events};
await writeFile("content/extension-contracts.json", JSON.stringify(snapshot, null, 2) + "\n");
console.log("Updated contract snapshot from " + revision + " (" + hostVersion + ")");
```

Run the saved utility from the **site repository root**. In POSIX:

```sh
node '/path/to/gravewright/data/site-maintenance/update-extension-contracts.mjs'
```

In PowerShell:

```powershell
node 'C:/path/to/gravewright/data/site-maintenance/update-extension-contracts.mjs'
```

Review the JSON diff and `domain-api.js` convenience methods, then update recipes, capability links and tests for any changed signatures or permissions. Sync the technical documentation from a checkout whose HEAD is that same revision using `scripts/sync-project-docs.mjs --source <path>`. Keep `content/reference/catalog.json`, the contract provenance and the documented public version aligned. Finally run `npm test`, and run host integration/native/browser checks explicitly with disposable data. A successful static build alone does not prove installation, persistence, authorization or rendering on the VTT.

## Preview commands

Use Node.js 22 or newer. There are **no npm dependencies to install**.

```sh
git clone https://github.com/Gravewright/site.git
cd site
npm run build
npm start
```

Open **http://127.0.0.1:4173**. Press Ctrl+C to stop. For another port, use `PORT=4174 npm start` in POSIX shells, or the following in PowerShell:

```powershell
$env:PORT='4174'
npm start
```

The server binds only to loopback and serves existing files; it does not rebuild or watch sources. After editing, run `npm run build` and refresh the browser. Generated HTML can also be opened directly; serving locally is preferable for clipboard access and video captions.

## Add your images and videos

Read [MEDIA.md](MEDIA.md) for the complete list of filenames, bilingual alternative text, recording briefs, sizes, posters, captions and transcripts. Its [Portuguese version](MEDIA.pt-BR.md) contains the same instructions.

1. Place the media at the exact paths listed there. Screenshots can supply separate English and Portuguese files through `files.en` and `files.pt`, with `file` as the shared fallback.
2. Run `npm run build` again and refresh the preview.
3. Run `npm run check:media` when all media are ready.

Missing media render as designed placeholders, with the expected filename visible. Nonexistent images and videos are not requested. Real videos use native controls, no autoplay, language-specific captions and transcript links when supplied. Text alternatives must be revised if the final media depict something different.

## Edit content

| File | Purpose |
| --- | --- |
| `content/presentation.mjs`, `scripts/components.mjs` | Shared editorial copy and the reusable Alpha notice |
| `content/site.mjs` | English/Portuguese copy, public version, release URLs and source commands |
| `content/wiki.mjs`, `content/ai-guides.mjs` | Product procedures and AI development guides in both languages |
| `content/reference/` | Complete technical reference snapshot and pinned source catalog |
| `content/tutorials.mjs`, `content/tutorial-*.mjs` | Task-oriented bilingual guides, complete project sources and executable recipes |
| `content/extension-contracts.json`, `content/tutorial-capabilities.mjs` | Explicitly refreshed host contract snapshot and implementation coverage map |
| `scripts/build-examples.mjs` | Generates package/surface/tutorial sources and ZIPs from authored content; bundles Blueprint fixtures |
| `assets/examples/blueprints/` | Authored Blueprint JSON, checker and README; `examples.zip` is generated |
| `content/wiki-media.json`, `assets/wiki/` | Screenshot-to-article mapping, real images and provenance |
| `scripts/build-knowledge.mjs`, `scripts/markdown.mjs` | Static knowledge pages and Markdown rendering |
| `knowledge.css`, `knowledge.js` | Documentation layouts and local full-text search |
| `content/media.json` | Shared/localized media paths, dimensions, titles, alternative text, recording briefs and video duration |
| `scripts/build.mjs` | Shared page template; generates both HTML pages |
| `styles.css` | Template styles and responsive/media additions |
| `script.js` | Mobile menu, section-preserving language links, copy buttons and reduced-motion-aware reveals |
| `assets/icon.svg` | Unchanged icon from the supplied template |
| `scripts/serve.mjs` | Local preview server with video byte-range support |
| `scripts/check.mjs` | Generated-page, localized-asset, metadata and accessibility checks |

Edit the sources and rebuild rather than editing generated files. `npm run build` writes `index.html`, `pt-br.html`, `docs/`, `wiki/`, `MEDIA.md`, `MEDIA.pt-BR.md`, `knowledge-search.json`, `content/knowledge-manifest.json`, `sitemap.xml`, package/surface sources and ZIPs under `assets/examples/`, and projects under `assets/tutorials/`. The Blueprint JSON/checker/README under `assets/examples/blueprints/` are reviewed inputs; rebuild their archive after changing them. Keep generated outputs in the same review and commit as their sources.

A media replacement requires reviewing its actual version, language, dimensions, framing, captions, license, hashes and provenance in `content/media.json`, `content/wiki-media.json` and the relevant asset README. An existing 0.3.0 screenshot remains a 0.3.0 capture when the public download becomes 0.3.2. Update screenshot provenance only after producing and reviewing new media.

All pages contain their text at build time and work without JavaScript. The reference follows the current Django project, with pinned source links. No external fonts, trackers or CDN scripts are used.

When publishing a VTT release, update `publicVersion`, release copy and FAQs together, then rebuild. The download URL and structured-data version derive from `publicVersion`; verify that the public ZIP is available first. Both languages must describe the same release status and Translator requirement.

## Checks

```sh
node --test scripts/*.test.mjs  # source, behavior and Markdown tests; no site build
npm run build                  # regenerate all published outputs
npm run check                  # check the existing generated files
npm test                       # node:test, build and normal check in that order
npm run check:media            # also require all planned media files
git diff --check
```

`npm test` is defined by this site's `package.json`. `npm run check` and `npm run check:media` do not rebuild: run the build first when validating changed sources. Preview both languages at desktop and mobile widths; check navigation, search, downloads, images, video seeking/captions and code-copy controls. These checks do not establish native VTT integration or a successful public deployment.

The normal check accepts placeholders; the strict check requires every shared and localized asset. Current 0.4.0 captures, historical captures and the walkthrough are described in `content/media.json`, including the video’s final filename, duration, caption tracks and transcripts. The earlier 0.2.1 universal walkthrough and 0.3.0 Builder image remain historical sources. Optional DnD sheet and compendium examples retain their own package/version labels; they do not define the core’s rules support. `durationSeconds` records the final edit’s actual duration.

Both dragon images are retained: the historical illustrated video poster and the earlier supplied tabletop capture (`assets/images/table-overview.webp`). The latter appears in a secondary expandable gallery, with a visible thumbnail, and is distinct from the current 0.4.0 captures and retained 0.2.1 media. Link sharing uses the original dragon artwork with its historical lettering; current interface screenshots belong in the gallery. Future releases should refresh the demonstrations while preserving the dragon as the social artwork. The Moonfall Abbey map and Seraphina Vale portrait were generated for the original demonstration and reused in the application. The original Seren Ashford PDF remains a tutorial source, rather than the website's character-sheet screenshot. See [demo sources, prompts and hashes](assets/demo/README.md) and [media credits](THIRD_PARTY_NOTICES.md). Review playback, seeking, synchronized captions, alt text and mobile readability in a browser after changing media.

Licensing and template attribution are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Publish with GitHub Pages

This repository publishes the generated files committed to `main` at the repository root. There is no site-authored deployment workflow or remote npm build; the GitHub-managed **pages build and deployment** run deploys those checked-in files. Keep `CNAME` set to `gravewright.com` and retain its matching custom-domain configuration in [Settings → Pages](https://github.com/Gravewright/site/settings/pages).

Before publishing, verify that the VTT release and its ZIP are public, synchronize the reference/contracts to the reviewed release, and run `npm test`, `npm run check:media` and the local browser review. Inspect `git status --short` and the complete diff, then stage only reviewed sources and their generated outputs. Keep local host checkouts, environment files, caches, keys, test output and unpublished media outside the public commit. Commit the result to `main` and publish it with:

```sh
git push origin main
git rev-parse HEAD
```

Use that SHA to verify the **pages build and deployment** run in [Actions](https://github.com/Gravewright/site/actions) and the `github-pages` environment in [Deployments](https://github.com/Gravewright/site/deployments). Wait for a successful deployment of the same commit; a successful push alone does not establish publication. Then open [the English home page](https://gravewright.com/), [Portuguese home page](https://gravewright.com/pt-br.html), wiki and developer guides, and confirm the public version, release download, navigation, search and media. Check HTTPS responses and rendered content after any CDN/browser cache has refreshed.

A domain change also needs coordinated DNS, Pages custom-domain/HTTPS settings, `CNAME`, canonical/social origins in `scripts/seo.mjs`, and source links/checks that contain the old domain. Review occurrences with `rg -n "gravewright.com" content scripts CNAME robots.txt`, rebuild and validate sitemap/robots/canonical links together. Editing `CNAME` alone does not configure DNS or certificates.

## SEO

SEO metadata is generated by `scripts/seo.mjs` and `scripts/build-knowledge.mjs`: localized titles and descriptions, canonical URLs, language alternates, Open Graph, large-image social cards and structured data for the product, articles and collections. Sharing uses `assets/images/gravewright-share-dragon.jpg` (1200 × 676, 257,815 bytes), a byte-identical copy of the original `gravewright-social-v3.jpg` dragon artwork with its historical “Gravewright / The Dragon’s Legacy / Alpha” lettering. This is promotional artwork, not a screenshot of the current interface. The former `assets/images/gravewright-social-032.jpg` URL also serves the dragon for compatibility; the real 0.3.2 tabletop JPEG is preserved as `assets/images/tabletop-preview-032.jpg`, alongside the gallery’s interface captures. The social image’s path and dimensions are in `scripts/seo.mjs`; video posters are recorded separately in `content/media.json`. The checks enforce JPEG format and a 300 KB size budget. Keep the dragon for sharing when updating future releases, and place new screenshots in the gallery. `sitemap.xml` lists all public pages and `robots.txt` points crawlers to it.

Reference: [Open Graph protocol](https://ogp.me/) and [Google software application structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app).
