# BlackCurrant UI

The canonical component files live in `src/components/`. Keep app-specific authorization, network requests and data ownership in the consuming app. Reuse shared token variables, the skeleton, buttons, dialogs, and grid states for system components.

Read [the component catalog](docs/components.md) and [the repository UI skill](.agents/skills/blackcurrant-ui/SKILL.md) when changing component behavior. Update the relevant Storybook fixture. Review light and dark styling and verify keyboard behavior and empty, loading and error states that the change affects.

For releases, update the package version in `src/components/package.json` and regenerate the digest manifest with `npm run manifest`. Run `npm run build-storybook` and `npm run pack` before tagging. Hash-verified copies in consumers are generated from releases.
