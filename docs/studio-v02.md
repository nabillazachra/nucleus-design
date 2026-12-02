# Component Studio v0.2 — development preview

Studio v0.2 adds 14 configurable demonstrations, shared local state, event inspection, HTML specimen preview, independent light/dark canvases and constrained preview widths. Advanced Table and Charts use illustrative local data. Dialog uses native browser modal behavior.

## Scope and limitations
- Generated HTML is a specimen, not a complete distributable component API. Advanced examples point to studio.js for behavior.
- Inspect shows measured rendered dimensions and computed padding/radius, not Figma token overlays.
- Preview widths are constrained containers, not full iframe viewport emulation.
- Native JS remains the implementation language. React, TypeScript, Figma synchronization and full accessibility conformance are separate milestones.
- The new browser smoke suite exercises representative behavior, not every state or visual regression.
- No external data is transmitted by the demos.
