# BlackCurrant UI

[![Build design system](https://github.com/T-REX-XP/blackcurrant-ui/actions/workflows/package.yml/badge.svg?branch=main)](https://github.com/T-REX-XP/blackcurrant-ui/actions/workflows/package.yml)

Source for `@blackcurrant/ui`. It includes Svelte controls, data grids, navigation, semantic tokens, themes, and server-rendered Jinja adapters.

Browse the [live Storybook](https://t-rex-xp.github.io/blackcurrant-ui/) for component examples, complete workspace layouts, and Jinja usage.

## Develop

```sh
npm ci
npm run storybook
npm run check
npm run build-storybook
npm run pack
```

Storybook runs locally at `http://localhost:6006`. The build workflow uploads the static catalog and package for every change. Tags publish an installable tarball and its SHA-256 checksum on [GitHub Releases](https://github.com/T-REX-XP/blackcurrant-ui/releases).

- [Component catalog and usage](docs/components.md)
- [Install, vendor, and release](docs/releases.md)
- [Contributor and agent instructions](AGENTS.md)
