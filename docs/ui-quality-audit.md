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
| Gradients | Three brand specimens; full neutral and brand gradient inventory missing. |
| Typography | Desktop and mobile sizes and line heights; reference weights and responsive token mapping require review. |
| Spacing | 4px scale; full container spacing documentation pending. |
| Grid layouts | Reference widths only; actual column and gutter specimens pending. |
| Radius & elevation | Nine radius IDs and six light elevation values; dark adaptation proposed. |
| Icons | Planned; original icon artwork and license verification pending. |
| Button | Five sizes, hierarchy, icon positions and interactive states; exhaustive reference combinations and exact geometry not verified. |
| Social buttons | Planned; provider-specific brand assets and rules pending. |
| Checkbox | Selection, mixed and disabled states; reference size and description variants incomplete. |
| Checkbox group | Select all and mixed state; pricing, user and option cards pending. |
| Radio | Controlled options and disabled state; card layouts and description variants incomplete. |
| Switch | Controlled toggle; full reference sizes, labels and disabled matrix incomplete. |
| Slider | Single value; dual-thumb range, tooltip placements and size variants pending. |
| Avatar | Initials, sizes, presence and groups; image/fallback and label-group variants incomplete. |
| Badge | Semantic and removable variants; additional palettes, icon/avatar variants pending. |
| Table | Sorting, filtering, selection, deletion and pagination demo; reference cell types, files and layouts incomplete. |
| Charts | Bar and line demos; area, stacked, pie/donut, radar and radial variants incomplete. |
| Progress | Determinate and indeterminate bar plus circle reference specimen; semicircle and full state/label matrix incomplete. |
| Pagination | Page navigation and size control; numbered/ellipsis and dots/line variants pending. |
| Tooltip | Four placements and Escape dismissal; delay, arrow and reference variants incomplete. |
| Dialog | Confirmation, destructive and information; full reference layouts and mobile variants incomplete. |

## Release gate
`tests/quality.cjs` checks all 24 routes (23 documentation pages plus overview) in both themes at three viewport widths, verifies real route titles, detects hero chip/annotation intersections and checks studio geometry and selected-label clipping. At desktop/light it exercises each available property select option and checkbox. Captures screenshots for human review. Existing functional and cross-engine responsive suites remain. No claim of full reference parity or visual review until screenshots are reviewed and remaining gaps are resolved.
