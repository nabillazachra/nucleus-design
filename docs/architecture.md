# Architecture — draft

The source references comprise 23 images. Existing foundations: brand identity, color scales, gradients, DM Sans typography, 4px spacing, responsive layouts, radius and elevation, icons. Existing components: avatars, badges, buttons, checkbox and selection groups, charts, dialogs, pagination, progress, sliders, social buttons, tables, switches and tooltips.

## Decisions
- Start with dependency-free static documentation and CSS custom properties. React/TypeScript packages are a separate milestone.
- Preserve original brand values; use darker brand 600 for primary actions with white text, subject to audit.
- Separate primitive values, semantic roles and future component aliases.
- Radius numbering follows original reference; spacing uses the original numeric keys.
- Theme is a provisional light/dark implementation.
- Original logo, photos, font binary, third-party brand marks and vector icons are not included pending asset and licensing review.

## Review gates
- Transcribe full palettes and original variant matrices from source Figma or higher-resolution exports.
- Validate responsive layouts, keyboard interaction, contrast, screen readers and browser compatibility.
- Add reusable component APIs, unit tests and visual regression tests.
- Add full range slider, chart families, table controls, modal templates and social authentication presentation.
- Confirm ownership and redistribution permissions before release.
- Never merge or deploy without maintainer approval.
