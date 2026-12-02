import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';

const directory = new URL('../src/components/', import.meta.url);
const manifestFile = new URL('release.json', directory);
const pkg = JSON.parse(await readFile(new URL('package.json', directory), 'utf8'));
const names = (await readdir(directory, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name !== 'release.json')
  .map((entry) => entry.name)
  .sort();
const files = Object.fromEntries(await Promise.all(names.map(async (name) => {
  const source = await readFile(new URL(name, directory), 'utf8');
  return [name, createHash('sha256').update(source.replaceAll('\r\n', '\n')).digest('hex')];
})));
const manifest = {
  name: pkg.name,
  version: pkg.version,
  canonicalRepository: 'https://github.com/T-REX-XP/blackcurrant-ui',
  canonicalPath: 'src/components',
  files,
};
const expected = JSON.stringify(manifest, null, 2) + '\n';
if (process.argv.includes('--check')) {
  const current = (await readFile(manifestFile, 'utf8')).replaceAll('\r\n', '\n');
  if (current !== expected) throw new Error('Package manifest is stale. Run npm run manifest and review the diff.');
  await mkdir(new URL('../artifacts/', import.meta.url), { recursive: true });
} else {
  await writeFile(manifestFile, expected);
}
console.log(`${pkg.name} ${pkg.version} · ${names.length} package files verified`);
