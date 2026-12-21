---
name: blackcurrant-ui
description: Build and document shared Svelte and Jinja UI components using BlackCurrant tokens, grids, controls, and release conventions.
---

Read [the component catalog](../../../docs/components.md) and inspect the nearest Storybook fixture. Choose an existing component before adding a new primitive. Keep authorization, data fetching, copy, and persistence in the app. Preserve the supported props and Jinja macros, and use semantic token names.

Include representative states in Storybook. Verify keyboard interaction, focus, and mobile layouts for affected components. Run `npm run build-storybook` and `npm run pack`. Follow [release and consumption](../../../docs/releases.md) to publish or update a pinned downstream copy.

For admin workspaces, start with the [App World reference](../../../docs/components.md#admin-workspace-reference). Reuse the shared shell, brand, search, grouped navigation, breadcrumb, account menu and notifications. Use an app task and synthetic data to show the composition. Verify Docs and Canvas, keyboard navigation, expanded and collapsed rails, the mobile drawer, and light and dark styles.

Keep the reference implementation canonical for every BlackCurrant consumer. Application-specific styles, inline components, duplicate controls, and shared-control overrides are prohibited. Extend an existing canonical component when a capability is missing and verify its reference fixture before releasing it. Consumers supply brand and domain content, state, actions, and authorization. The compact logo expands navigation; only the expanded rail contains a collapse control. Use shared grid row actions with permission-aware disabled reasons.

Use shared icons for inline record and notification actions, including mark-as-read and mark-all-as-read. Use `Button iconOnly` with an accessible label and hover title for inline actions; keep a visible label on page-level primary commands.

For record workflows, compose the workspace Listings grid and Application settings form references. Keep row actions under the shared Actions header, use labeled icon buttons, and keep form sections and footer actions distinct. Use `Button variant="ai"` with a task label and the shared sparkles icon for AI assistance.

Use ThemeProvider for palette and typography, PageLayout for page structure, and FeatureTile for a dashboard task. Use dedicated Tabs for same-page panels. Supplement form inputs with InfoHint and validate at the control and submit boundaries. Verify keyboard, light/dark, and narrow layouts.

Use the shared Skeleton primitive for pending layouts, EmptyState for empty or failed views, and RecordImage for artwork fallbacks. Match the loaded layout and verify reduced motion. Provide one loading announcement per region.

Use the compact grid toolbar, InfoHint callout, and validation indicator patterns. Use Card for preview/header/body/footer composition, CounterBadge for counts, and PresenceBadge for availability. Keep control colors on semantic theme tokens.

Use the shared Carousel, Avatar, MessageBar, and Toast components. Verify keyboard slide navigation, presence labels, persistent message actions, and mobile toast dismissals.

Use the [control behavior checklist](../../../docs/components.md#control-behavior) when implementing or reviewing any control. Show meaningful live feedback, valid and invalid states, keyboard behavior, and a text or symbol cue alongside color. Explain units and accepted formats where they can be ambiguous.
