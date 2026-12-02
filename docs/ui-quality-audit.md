# Visual and reference audit

## Findings and fixes
- Hero labels were overlapped by absolutely positioned floating chips. The chips now occupy a separate flow band. Three full elliptical paths replace the masked, fragmented trajectories. The SVG center is smaller so the orbits can remain continuous.
- Studio selects used browser-default chevrons and inconsistent padding. The native select semantics remain, but controls now share sizing, radius, typography and a custom chevron. Properties are grouped; toolbars wrap by available space. React showcase inputs use the same geometry.
- Buttons gained five sizes and icon-only state; typography now includes desktop and mobile reference scales.

## Reference coverage
This is an inventory-level audit against the supplied design boards, not a pixel-perfect visual certification. The following gaps remain explicitly documented on the relevant pages.

| Page | Coverage / remaining gap |
| --- | --- |
| Brand Logo | Raster wordmark and reconstructed vector mark; master geometry and clear-space rules still need original vector assets. |
| Colors | Selected brand and semantic samples; complete 11-step palette families missing. |
| Gradients | 11 linear specimens implemented; 3 source fills unresolved. |
| Typography | Desktop and mobile sizes and line heights; reference weights and responsive token mapping require review. |
| Spacing | 17 spacing tokens and 4 container widths visualized; broader adoption pending. |
| Grid layouts | 3 viewport specimens, 5 container layouts and interactive grid; device defaults proposed. |
| Radius & elevation | Nine radius IDs and six light elevation values; dark adaptation proposed. |
| Icons | Planned; original icon artwork and license verification pending. |
| Button | Five sizes, hierarchy, icon positions and interactive states; exhaustive reference combinations and exact geometry not verified. |
| Social buttons | Planned; provider-specific brand assets and rules pending. |
| Checkbox | Two sizes, square/circular selection, label/description, checked/mixed and visual states; exact Figma dimensions pending. |
| Checkbox group | Preference, pricing and user cards with synchronized selection; image assets and exhaustive reference combinations pending. |
| Radio | Two sizes, bare/label/description/card layouts and visual states; exact reference geometry pending. |
| Switch | Two sizes, brand/soft treatments, bare/label/description and visual states; exact reference geometry pending. |
| Slider | Single and dual-thumb range with synchronized bounded values, label modes; reference interval matrix and exact tooltip geometry pending. |
| Avatar | Initials, sizes, presence and groups; image/fallback and label-group variants incomplete. |
| Badge | Semantic and removable variants; additional palettes, icon/avatar variants pending. |
| Table | Sorting, filtering, selection, deletion and pagination demo; reference cell types, files and layouts incomplete. |
| Charts | Bar and line demos; area, stacked, pie/donut, radar and radial variants incomplete. |
| Progress | Bar, circle and semicircle, five radial sizes, label placements and indeterminate bar; exact source geometry remains unverified. |
| Pagination | Numbered/ellipsis, simple, dots and lines with synchronized page navigation; source alignment and grouped button variants remain incomplete. |
| Tooltip | Four placements and Escape dismissal; delay, arrow and reference variants incomplete. |
| Dialog | Confirmation, destructive and information; full reference layouts and mobile variants incomplete. |

## Release gate
`tests/quality.cjs` checks all 24 routes (23 documentation pages plus overview) in both themes at three viewport widths, verifies real route titles, detects hero chip/annotation intersections and checks studio geometry and selected-label clipping. At desktop/light it exercises each available property select option and checkbox. Captures screenshots for human review. Existing functional and cross-engine responsive suites remain. No claim of full reference parity or visual review until screenshots are reviewed and remaining gaps are resolved.

## Grid and spacing follow-up
Original `Layout Grid.webp` shows Desktop 1280px, Tablet 768px, iPhone 375px and auto grids 12/6/5/3/2 columns. `Layout Spacing.webp` shows 17 spacing tokens and container sm/md/lg/xl (640/768/1024/1280px). Device column counts 12/6/4 and margin/gutter defaults are implementation decisions because fine annotations are not reliably legible in the raster. Virtual grid illustration uses proportional CSS tracks; spacing previews are constrained at narrow canvas widths. The gradient board shows 14 specimens; 11 readable linear fills are implemented, two decorative multi-stop fills and one conflicting printed endpoint await source clarification. CSS utility is available; existing application layouts are not migrated wholesale.

## Selection-control pass
Reopened Checkbox, Checkbox-group, Toggles and Sliders boards. Added shared native selection markup, two sizes, bare/label/description/card layouts, visual-state specimens, pricing/user/preference group examples, toggle tones and a bounded dual-thumb slider. Size values, sample copy, and precise track geometry are implementation choices; reference image/avatar assets and exhaustive combinations remain incomplete. Browser validation required.

## Feedback and navigation pass
Reopened Progress Indicators and Paginations boards. Added bar, radial and semicircular progress, multiple radial sizes and four label modes; added numbered/ellipsis, simple, dot and line pagination with shared navigation state. Floating label treatment is an adapted layout rather than an exact Figma-positioned tooltip. Grouped and alignment variants remain open. Tests added, not yet verified.
