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
| Avatar | Six sizes, initials/icon/illustrated image, presence, label and group specimens; real image fallback and source photographs pending. |
| Badge | 13 tone families, three sizes, eight content variants and badge groups; proposed extended tone values need source verification. |
| Table | Nine cell treatments, interactive member/file datasets, search, filter, sorting, selection, deletion, density and pagination; additional cell actions and exact reference layouts incomplete. |
| Charts | Eight chart types, series visibility, data inspection, donut thickness and data table; full reference geometry and series matrix still pending. |
| Progress | Bar, circle and semicircle, five radial sizes, label placements and indeterminate bar; exact source geometry remains unverified. |
| Pagination | Numbered/ellipsis, simple, dots and lines with synchronized page navigation; source alignment and grouped button variants remain incomplete. |
| Tooltip | Eight placements, light/dark treatments, arrow, description, delay and help-icon trigger; exact collision geometry still pending. |
| Dialog | Six dialog types, alignment, action layouts and sheet variant; advanced OTP, QR, date and media forms remain incomplete. |

## Release gate
`tests/quality.cjs` checks all 24 routes (23 documentation pages plus overview) in both themes at three viewport widths, verifies real route titles, detects hero chip/annotation intersections and checks studio geometry and selected-label clipping. At desktop/light it exercises each available property select option and checkbox. Captures screenshots for human review. Existing functional and cross-engine responsive suites remain. No claim of full reference parity or visual review until screenshots are reviewed and remaining gaps are resolved.

## Grid and spacing follow-up
Original `Layout Grid.webp` shows Desktop 1280px, Tablet 768px, iPhone 375px and auto grids 12/6/5/3/2 columns. `Layout Spacing.webp` shows 17 spacing tokens and container sm/md/lg/xl (640/768/1024/1280px). Device column counts 12/6/4 and margin/gutter defaults are implementation decisions because fine annotations are not reliably legible in the raster. Virtual grid illustration uses proportional CSS tracks; spacing previews are constrained at narrow canvas widths. The gradient board shows 14 specimens; 11 readable linear fills are implemented, two decorative multi-stop fills and one conflicting printed endpoint await source clarification. CSS utility is available; existing application layouts are not migrated wholesale.

## Selection-control pass
Reopened Checkbox, Checkbox-group, Toggles and Sliders boards. Added shared native selection markup, two sizes, bare/label/description/card layouts, visual-state specimens, pricing/user/preference group examples, toggle tones and a bounded dual-thumb slider. Size values, sample copy, and precise track geometry are implementation choices; reference image/avatar assets and exhaustive combinations remain incomplete. Browser validation required.

## Feedback and navigation pass
Reopened Progress Indicators and Paginations boards. Added bar, radial and semicircular progress, multiple radial sizes and four label modes; added numbered/ellipsis, simple, dot and line pagination with shared navigation state. Floating label treatment is an adapted layout rather than an exact Figma-positioned tooltip. Grouped and alignment variants remain open. Tests added, not yet verified.

## Identity, badge and overlay pass
Avatar and Badge boards reviewed alongside Tooltip and Modal boards. Added shared markup for avatar content, six sizes, group/label layouts and status indicators; local original illustrated portrait is not the reference photograph or actual photo fallback. Badge adds 13 proposed tone families, three sizes, eight content patterns, group labels and add/remove demo events. Tooltip includes eight placements, arrow, light/dark, description and delay. Modal includes six types, inline/stacked actions, centered/wide/sheet layouts; advanced modal families not yet implemented. Exact source palette, geometry and all visual QA remain open. Prior responsive CI reported six Firefox timeouts; output text synchronization and per-stage logging added, cause not verified. All browser suites run independently after browser setup so failure does not suppress quality screenshots.

## Data display pass
Compared Charts.webp and Tables.webp directly. Added grouped/stacked bars, lines, areas, pie/donut with adjustable hole, radial averages and radar, keyboard-inspectable data marks, and illustrative category legend/data table. Added nine representative table cell treatments, member/file datasets, density and page size controls, and empty-state specimens. Exact reference chart series count, dimensions, visual styles, full table layout matrix, and additional interactive cell actions are not yet verified. Data is illustrative. Switching dataset resets local demo records; no actual files are managed. Tests added but not yet run on this commit.

## Final foundation and actions pass
Reopened Color Systems, Buttons, Icon Pack and Social-media-buttons boards. Added 14 color families × 11 steps (154), including previously established brand values; small raster labels are partially reconstructed, not exact source token certification. Contrast ratios are calculated for black/white foreground only. Added full matrix of current four button hierarchies × five sizes × six states, plus icon arrangements. Added 43 original base icons and featured treatments, six illustrative provider sign-in patterns and five text-only store link specimens. Not a complete original icon pack or official provider asset integration. Auth and store destinations are not implemented. Remaining source-only items: original master vectors, exact palette verification, three gradient fills, complete advanced variants and screenshot review. No claim of pixel parity.

## Progress and virtual viewport correction
User observed invisible indeterminate progress and ineffective widths above the available preview. Explicit progress tracks/fills replace native browser painting, with visible indeterminate animation for bar, circle and semicircle and a static reduced-motion state. Fit uses a real requested-width layout container scaled into available space; 100% uses a local horizontal scroll region. Width readout reports virtual CSS width and zoom. Component container queries respond to virtual width; top-level viewport media queries still respond to the actual browser viewport (not iframe/device emulation). Browser checks extended; verification pending.
