# Verification record

Date: `2026-11-29`.
Version: `0.1.0`.
Browser: cloud Chromium.

## Automated checks

Nine tests passed.
JavaScript syntax checks passed.
Asset imports resolve locally.
Relative entrypoint paths were checked.

| Area | Coverage |
| --- | --- |
| Builder roundtrip | Shapes, directions, connections, labels |
| Unsupported source | Builder refuses conversion |
| Template source | Flowchart roundtrip |
| Sharing | Unicode and appearance preservation |
| Limits | Oversized data rejection |
| Validation | Appearance allowlist |
| Labels | Source delimiter removal |
| Vendor bundles | Relative import existence |
| GitHub subpaths | Relative entrypoint URLs |

## Browser observations

| Check | Observation |
| --- | --- |
| Initial flowchart | Rendered |
| Shape creation | Sixth shape appeared |
| Label editing | Editor accepted replacement |
| Shape setting | Pill option accepted |
| Undo and redo | Controls exercised |
| PNG export | Download completed |
| SVG export | Download completed |
| JSON export | Download completed |
| Invalid source | Syntax error displayed |
| Source recovery | Valid diagram rendered afterward |
| Night theme | Canvas and diagram changed |
| Sketch appearance | Hatching rendered |
| All eight templates | Each reached Diagram ready |
| Share dialog | Generated project link |
| Share-link navigation | Project opened |
| Autosave | Saved status appeared |
| Reload | Saved project restored |
| Phone width | 390px iframe inspected |
| Tablet width | 768px iframe inspected |
| Editor drawer | Opening and closing checked |
| PDF action | Print action invoked |

Phone/tablet checks used iframe widths.
They weren't physical device sessions.
Tablet overflow was found.
The drawer layout resolved it.
A close control was added.

## Remaining verification

- PDF file output not inspected
- Real printer output not inspected
- Clipboard permissions not exercised
- File imports not browser exercised
- Transparency exports not browser exercised
- Firefox and Safari not exercised
- Android hardware not exercised
- PocketBook not exercised
- Screen-reader navigation not exercised
- Storage exhaustion not exercised
- Penetration testing not performed
- GitHub Actions deployment not executed
- Hostinger deployment not executed

These gaps are not passes.
Retest exports after renderer upgrades.
