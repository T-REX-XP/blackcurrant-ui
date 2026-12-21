# BlackCurrant UI

The canonical component files live in `src/components/`. Keep app-specific authorization, network requests and data ownership in the consuming app. Reuse shared token variables, the skeleton, buttons, dialogs, and grid states for system components.

Read [the component catalog](docs/components.md) and [the repository UI skill](.agents/skills/blackcurrant-ui/SKILL.md) when changing component behavior. Update the relevant Storybook fixture. Review light and dark styling and verify keyboard behavior and empty, loading and error states that the change affects.

For releases, update the package version in `src/components/package.json` and regenerate the digest manifest with `npm run manifest`. Run `npm run build-storybook` and `npm run pack` before tagging. Hash-verified copies in consumers are generated from releases.

For workspace changes, compare the current BBID or App World portal and follow the [admin workspace reference](docs/components.md#admin-workspace-reference). Verify the composition in Storybook Docs and Canvas on desktop and phone.

Keep the App World portal reference canonical across BlackCurrant applications. Consumers must use existing shared controls and semantic tokens. Prohibit application-specific styles, inline UI components, duplicated controls and local overrides of common components. Fix missing capabilities in this repository and release a versioned package for consumers. Keep logo expansion, collapse controls, grid actions, forms, details, palette and keyboard behavior consistent.

For workspace grids and forms, use the Listings and Application settings references. Verify the header, desktop icon actions, mobile row layout, loading, empty and filtered states. Give AI actions a visible task label using the shared AI button variant.

Use ThemeProvider and semantic tokens for workspace palettes. Use PageLayout for dashboard, grid and form composition. Include shared iconography and type styles in references. Verify keyboard tabs, contextual help, and invalid form submission.

For placeholder work, verify matching loaded and skeleton geometry, reduced motion, and separate empty, filtered, and failed states in Storybook. Keep illustration content app-owned.

For compact controls, use labeled icon buttons in grid toolbars, shared callouts for help, and icon plus text for validation. Build cards and badges from the shared components and verify the provider palette at phone and desktop widths.

Use the shared Carousel, Avatar, MessageBar, and Toast components. Verify keyboard slide navigation, presence labels, persistent message actions, and mobile toast dismissals.

Apply the [control behavior checklist](docs/components.md#control-behavior) to shared controls and examples. Verify labels, feedback, validation and recovery, keyboard access, cues beyond color, and consistent formats.
