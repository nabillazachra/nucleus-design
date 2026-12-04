# Atlas connected workspace

Local showcase, not a hosted collaboration service. Board groups and moves actual projects via accessible selects. Tasks have CRUD, project links, priority, due date, owner, filtering, sorting, pagination and status changes. Team is derived from owners and assignees. Overview counts and deadlines use the same task dataset. Project progress remains independently managed. Project deletion cascades to linked tasks; reset restores both datasets. Sample task dates are relative to initialization. No backend, authentication, real notifications, multi-user sync or drag-and-drop. Tests added; browser and visual review required.

## Project drill-down
Deep-linkable project detail, separate project health and task completion, linked task filtering, inline status changes, and contextual task creation. Project links from the overview, table and board now navigate to details; dedicated Edit controls remain. Missing record view and direct reload supported. No route-level server required. Tests expanded to cover deep links and contextual task creation.

## Planning and workspace tools
Calendar month and deadline timeline derive from task due dates, with project filtering and task edit access. Activity records actual local mutations (bounded to 200 events). Notification center shows local history, supports unread state and mark-all-read; preferences determine unread status for new events. Global search covers projects and tasks with Ctrl/Cmd+K. No server-side audit, real push delivery or external calendar integration. Tests added, results pending.

## Workspace polish
Grouped navigation, live open-task count, mobile dismiss backdrop, sticky header, container-adaptive board and task layouts, route focus and scroll reset, and explicit search result counts. Activity history is retained when restoring sample records. Responsive suite captures every Atlas route at representative phone/tablet/desktop widths in both appearances. General library regression remains a separate blocker; log retrieval returned 404 and no root cause is claimed.

## Diagnostic release gate
The previous commit passed TypeScript/Vite, dedicated hero checks and Atlas functional smoke testing. General library smoke still failed. Browser smoke is now partitioned into named scenarios, retaining original assertions and capturing failure screenshots, page HTML and structured results while proceeding through all scenarios. CI uploads diagnostics even on failure. This does not remove or weaken the release gate. React Lab navigation also closes the mobile sidebar on same-route clicks. Latest results pending.

## Release fixes from completed CI logs
Earlier responsive reports identified Tasks page document overflow at widths 320–430, and Firefox timed out during landing logo verification. Clip labels relative to their table cells and contain table scrolling; give the SVG explicit intrinsic dimensions and verify every logo using image decoding with source-specific error details. Browser regression reported the reduced-motion progress assertion; make static styling explicit and await the media-query state plus visible segment containment. All release assertions retained; full rerun required.
