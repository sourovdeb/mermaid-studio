# Agent handoff

## Goal

Continue Mermaid Studio for Mishu.
Host on sourovdeb.com and Pages.
Keep operation accessible for beginners.
Preserve all export choices.

Prototype version: `0.1.0`.
Mermaid version: `12.4.0`.
Prepared: `2026-11-29`, Réunion.

## Current delivery

A static app is implemented.
A preview deployment is included.
Source and hosting ZIPs accompany this.
README contains both hosting paths.
GitHub Pages deployment remains pending.
Website deployment remains pending.
No website content was modified.
No GitHub repository was created.

## Authorization

Build and prototype were requested.
Email delivery was requested.
WordPress publication needs user authorization.
Choose deployment targets with Mishu.
Avoid changing his homepage.
Never invent deployment success.

## Files

| Path | Responsibility |
| --- | --- |
| `dist/index.html` | Interface and dialogs |
| `dist/styles.css` | Layout and presentation |
| `dist/app.mjs` | Events, rendering, persistence, exports |
| `dist/core.mjs` | Models, validation, templates, sharing |
| `dist/vendor/mermaid/` | Pinned Mermaid browser bundles |
| `tests/core.test.mjs` | Data contract checks |
| `tests/assets.test.mjs` | Bundle and subpath checks |
| `.github/workflows/pages.yml` | GitHub Pages deployment |
| `QA.md` | Verification evidence |
| `.openai/hosting.json` | Preview hosting identity |

## Design intent

Canvas occupies the working area.
Build and Code share source.
Templates provide eight starting points.
Themes include Ink and Ocean.
Sketch uses Mermaid's hand-drawn look.
Controls support touch and keyboard.
No top-level marketing page exists.

## Source contract

Mermaid source remains authoritative.
Build mode parses a subset.
It accepts `N`-prefixed numeric IDs.
Each declaration occupies one line.
Each connection occupies one line.
Supported shapes: rectangle, decision, pill.
Supported directions: LR, TD, RL, BT.
Supported connectors: `-->`.
Edge labels use pipe delimiters.
Unrecognized syntax disables Build controls.
Code mode preserves that syntax.
Never overwrite unrecognized source.

## Rendering contract

Rendering uses `mermaid.render`.
Tasks serialize through a promise.
Request counters discard stale results.
Rendering is debounced after edits.
Exports await the render queue.
Exports require matching source/settings.
Invalid syntax blocks image export.
Source downloads still remain available.
Image downloads use SVG serialization.
PNG conversion uses browser canvas.
PDF uses `window.print()`.
Keep HTML labels disabled.
Otherwise PNG rendering can fail.

## Security contract

Mermaid uses `securityLevel: strict`.
Security settings remain override protected.
SVG output passes additional filtering.
Scripts and foreignObjects are removed.
Event attributes are removed.
External href values are removed.
This filtering has browser smoke coverage.
It lacks penetration-test coverage.
Do not claim a security audit.

Project text is never evaluated.
Imported titles use textContent.
Imports validate project fields.
Source length has a limit.
Connections have a rendering limit.
Tokens and API keys aren't used.

## Persistence contract

Storage key: `mishu-mermaid-studio-v1`.
Storage contains current and projects.
Projects use generated UUID identifiers.
Autosave uses a debounce.
Stored projects are validated during loading.
Failures request JSON backups.
No server stores project content.
Browser origins have separate libraries.
There is no migration mechanism yet.

## Project JSON

```json
{
  "format": "mermaid-studio",
  "version": 1,
  "title": "A diagram",
  "source": "flowchart LR\n  N1[\"Start\"]",
  "theme": "ocean",
  "look": "classic",
  "direction": "LR"
}
```

Exports include id and timestamp.
Imports generate a new identifier.
Direction also lives in source.
Source determines the rendered direction.
Share links contain encoded JSON.
Unicode encoding uses UTF-8 bytes.
Encoding is not encryption.

## Export acceptance

| Export | Acceptance condition |
| --- | --- |
| SVG | Opens without missing labels |
| PNG | Labels and connectors visible |
| Transparency | Background omitted when selected |
| PDF | Print preview contains diagram |
| MMD | Reopens with matching source |
| Markdown | Contains one Mermaid fence |
| JSON | Reopens with matching appearance |
| Clipboard PNG | Paste succeeds when permitted |
| Source clipboard | Exact source copied |
| Share link | Unicode roundtrip preserved |

PNG has pixel-area caps.
It may downscale larger diagrams.
Fonts use system Arial fallbacks.
Test exported fonts across platforms.

## Verification commands

```bash
npm test
npm run build
python3 -m http.server 4173 --directory dist
```

Open `http://localhost:4173`.
No dependency installation is required.
Node is for checks only.
Hosting requires static files only.

## Deployment sequence

1. Read README and QA.
2. Run both verification commands.
3. Test exports after editing.
4. Select the GitHub destination.
5. Commit source with workflow.
6. Enable Pages through Actions.
7. Verify its deployment URL.
8. Upload hosting ZIP contents.
9. Verify the website subfolder.
10. Preview WordPress embedding as draft.

Use relative asset paths throughout.
Do not add root-relative assets.
Keep `.openai` outside website uploads.
Keep Git metadata outside uploads.

## Next development priorities

1. Improve keyboard canvas navigation.
2. Expand export regression coverage.
3. Test clipboard across browsers.
4. Add source editor highlighting.
5. Consider IndexedDB for larger libraries.
6. Add project migration handling.
7. Add independent canvas position state.
8. Consider collaboration after requirements review.

Node dragging needs another layer.
Mermaid reflows its generated diagram.
Position changes require layout persistence.
Avoid promising Excalidraw feature parity.

## Known verification gaps

See QA for current results.
No Firefox device testing yet.
No PocketBook browser testing yet.
No screen-reader session yet.
No prolonged storage stress test.
No real printer verification yet.
No collaborative editing exists.

## Ready-to-paste continuation prompt

Read README, QA, and AGENT-HANDOFF.
Inspect existing code before changes.
Run npm test before editing.
Preserve source and export contracts.
Verify both hosting subpaths.
Retest edits, exports, and imports.
Keep WordPress changes as drafts.
Report only observed test results.
Document gaps without claiming coverage.
