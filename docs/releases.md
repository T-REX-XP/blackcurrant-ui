# Releases and adoption

The versioned package tarball includes Svelte source, CSS, Jinja adapters, and `release.json` with SHA-256 file digests. It is built by [GitHub Actions](https://github.com/T-REX-XP/blackcurrant-ui/actions/workflows/package.yml).

## Consume a release

Install a known version from GitHub Releases. This works with the existing `@blackcurrant/ui/Button.svelte` and other package imports.

```sh
npm install --save-exact https://github.com/T-REX-XP/blackcurrant-ui/releases/download/v1.11.1/blackcurrant-ui-1.11.1.tgz
```

For offline, Docker, or server-rendered consumers, verify `SHA256SUMS`, then unpack the package into the app's vendor directory. Copy `release.json` with the files. Review the manifest and verify the consumer's build before committing the update.

The initial source is the verified `@blackcurrant/ui` package from BBID commit `dcdcbfbd6626959e024cc631bc2568ff7814bfc8`. For applications still pinned to the BBID bundle, switch the next dependency update to a release from this repository and retire local release generation after the app's checks pass.

## Publish a release

1. Bump `src/components/package.json` and regenerate the manifest with `npm run manifest`.
2. Run `npm run build-storybook` and `npm run pack`. Commit the package and manifest together.
3. Tag the commit with the package version, prefixed with `v`, and push the tag. Actions reject version mismatches, build Storybook, and publish the tarball and checksums.
