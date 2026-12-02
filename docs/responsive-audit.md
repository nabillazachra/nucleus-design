# Responsive release gate

## Layout decisions
- Fluid gutters and spacing, flexible grid tracks, viewport-specific navigation, and component-workspace container queries.
- Studio presets and a continuous 240–1440 CSS pixel width slider. The actual measured frame width is displayed. Width is constrained by its available parent space: this is not a browser/device emulator.
- Atlas recent project rows preserve progress and avatar on narrow displays; data tables can scroll within their own container.
- The shared theme selector uses native radios with full clickable targets.

## Audit matrix
Chromium: 320×568, 375×812, 390×844, 430×932, 568×320, 768×1024, 820×1180, 1024×768, 1280×800, 1440×900, 1920×1080 and 2560×1440. Firefox: 320, 768, 1440. WebKit: 320, 568 landscape, 768, 1440. Each tested in both appearance modes. All 23 documentation routes including overview at selected Chromium sizes; representative routes elsewhere. Atlas overview, projects, settings and React lab plus landing are included. Browser test uses the copied production file layout, with external fonts blocked to exercise the fallback.

Checks cover document horizontal overflow, width controls, navigation, and runtime errors. Screenshot artifacts are captured for representative Chromium sizes; screenshots require separate human visual inspection. Browser engines and viewport dimensions are emulated, not physical device certification. Local scroll inside data tables is intentional. Full accessibility audit and visual regression baselines remain future work.
