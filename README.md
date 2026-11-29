# Mermaid Studio

A workspace for Mermaid diagrams.

Version: `0.1.0`  
Date: `2026-11-29`

## Try it

1. Open the prototype link.
2. Select Build or Code.
3. Add shapes and connections.
4. Choose Export.

Mermaid controls node placement.
Click shapes to edit labels.
Drag the canvas to pan.
Use zoom buttons for scaling.

## Included

- Flowchart builder
- Mermaid code editor
- Eight templates
- Four themes
- Sketch appearance
- Canvas pan and zoom
- Undo and redo
- Browser autosave
- Diagram library
- Source file imports
- Project imports and exports
- Share links
- Phone and tablet layouts
- Keyboard shortcuts

## Export choices

| Format | Contents | Notes |
| --- | --- | --- |
| SVG | Diagram image | Vector format |
| PNG | Diagram image | Normally 2× dimensions |
| PDF | Print output | Select Save as PDF |
| MMD | Mermaid source | Editable Mermaid text |
| Markdown | Mermaid code block | Source included |
| JSON | Project backup | Includes appearance settings |
| Clipboard PNG | Diagram image | Browser permission dependent |
| Clipboard text | Mermaid source | Clipboard access required |
| Share link | Encoded project | Anyone holding it can read |

Transparency supports SVG and PNG.
Image dimensions have export limits.
Maximum side: `8192` pixels.
Maximum area: `16,000,000` pixels.
Large diagrams receive reduced scaling.

## Run on Windows

Install Python if needed.
Extract the source ZIP.
Open the project folder.
Double-click `START-WINDOWS.bat`.
Visit `http://localhost:4173`.

## Run through terminal

```bash
python3 -m http.server 4173 --directory dist
```

Visit `http://localhost:4173`.
Use HTTP instead of `file://`.
No npm installation is required.

## GitHub Pages

1. Create a GitHub repository.
2. Upload this source folder's contents.
3. Keep `.github/workflows/pages.yml` included.
4. Open Settings, then Pages.
5. Select Source: GitHub Actions.
6. Open Actions, then Deploy Mermaid Studio.
7. Select Run workflow.
8. Open the deployment link.

The workflow deploys `dist/`.
It expects branch `main`.
Adjust the branch when necessary.
GitHub Pages serves static files.
Project subpaths need no changes.

Repository creation remains your choice.
No GitHub repository was created.
GitHub Pages remains undeployed.

## Hostinger / your website

1. Extract the hosting ZIP.
2. Open Hostinger File Manager.
3. Open `public_html`.
4. Create folder `mermaid`.
5. Upload the hosting contents.
6. Keep `index.html` inside `mermaid`.
7. Keep the `vendor` folder.
8. Visit `https://sourovdeb.com/mermaid/`.

That address is a target.
Deployment there remains unperformed.
The WordPress homepage remains untouched.
Use a subfolder or subdomain.
PHP and databases aren't required.

### Embed in WordPress

Paste into Custom HTML.
Keep the page as draft.
Preview before publication.

```html
<iframe
  src="/mermaid/"
  title="Mermaid Studio"
  width="100%"
  height="900"
  style="border:0"
  loading="lazy"
></iframe>
```

## Data and privacy

Diagram rendering happens in-browser.
Mermaid assets are bundled locally.
No CDN requests are required.
No accounts or API keys.
No application telemetry is included.
Hosting providers may retain logs.
Diagrams use browser localStorage.
Different origins have separate libraries.
Clearing browser data deletes diagrams.
Export JSON for backups.
Share links contain project data.
Encoding does not provide encryption.

## Limits

- No node position dragging
- No collaborative editing
- No cloud synchronization
- No AI generation
- No service worker
- No guaranteed offline reopening
- Builder supports flowcharts only
- Code supports Mermaid diagram types
- Browser storage: 100 projects
- Undo history: 100 snapshots
- Source limit: 50,000 characters
- Edge limit: 300 connections
- Builder limit: 100 shapes
- File limit: 1 MB
- Share-link limit: 12 KB

Builder accepts its generated syntax.
Custom syntax stays in Code.
Unsupported syntax isn't converted.
Syntax errors preserve source text.
Image exports require valid syntax.
Source exports remain available.
PDF uses the browser's printer.
Clipboard support varies across browsers.

## Checks

```bash
npm test
npm run build
```

Node `22.12+` is required.
No dependencies need installation.
See `QA.md` for evidence.
See `AGENT-HANDOFF.md` before changes.

## Sources

- [Mermaid repository](https://github.com/mermaid-js/mermaid)
- [Getting started](https://mermaid.ai/open-source/intro/getting-started.html)
- [Mermaid usage](https://mermaid.ai/open-source/config/usage.html)
- [Mermaid configuration](https://mermaid.ai/open-source/config/configuration.html)
- [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Mermaid version: `12.4.0`.
The npm package supplied bundles.
The upstream repository supplied licensing.
See `THIRD-PARTY.md` for attribution.
