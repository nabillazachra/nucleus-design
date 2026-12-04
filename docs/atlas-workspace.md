# Atlas connected workspace

Local showcase, not a hosted collaboration service. Board groups and moves actual projects via accessible selects. Tasks have CRUD, project links, priority, due date, owner, filtering, sorting, pagination and status changes. Team is derived from owners and assignees. Overview counts and deadlines use the same task dataset. Project progress remains independently managed. Project deletion cascades to linked tasks; reset restores both datasets. Sample task dates are relative to initialization. No backend, authentication, real notifications, multi-user sync or drag-and-drop. Tests added; browser and visual review required.

## Project drill-down
Deep-linkable project detail, separate project health and task completion, linked task filtering, inline status changes, and contextual task creation. Project links from the overview, table and board now navigate to details; dedicated Edit controls remain. Missing record view and direct reload supported. No route-level server required. Tests expanded to cover deep links and contextual task creation.
