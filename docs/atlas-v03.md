# Nucleus v0.3 — Atlas & shared React foundation

## Architecture
- Existing native documentation and Studio v0.2 remain available and regression-tested.
- `src/ui/index.tsx` exports typed React primitives and controlled component APIs.
- `src/ui/ui.css` consumes the same `tokens.css` used by the original website.
- Atlas and the React component playground both import the same shared module; the original native studio is not yet migrated.
- Vite builds the Atlas app under `dist/showcase`; GitHub Pages copies it under `/showcase/`.
- Product records and preferences are local sample data persisted in browser storage. There is no backend, authentication or actual notification delivery.

## Local development
```sh
npm install
npm run dev
npm run build
```

The package is private and not published. Reusable exports currently live in source rather than a distributable npm package; package lockfile, public package entrypoints, tree-shaking, type declaration generation, full component migration, and comprehensive accessibility and visual regression remain follow-up work. Direct dependency versions are pinned, but transitive dependencies are not locked yet.

## Quality gates
TypeScript and Vite build, existing native documentation browser smoke checks, plus Atlas Chromium smoke coverage for project creation/edit/delete, persisted records, filters, theme, shared components and mobile layout. These are representative tests, not a claim of full WCAG conformance or browser coverage.

## Appearance
Shared theme.js owns Light, Dark and System preference across landing, docs and Atlas. Native radio controls provide keyboard semantics. System follows OS changes; cross-tab storage changes update the control. Preview-specific themes remain isolated.
