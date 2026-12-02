import { readdir, readFile } from 'node:fs/promises';

const components = new URL('../src/components/', import.meta.url);
const stories = new URL('../stories/', import.meta.url);
const examples = await Promise.all((await readdir(stories)).map(
  (name) => readFile(new URL(name, stories), 'utf8'),
));
const names = (await readdir(components)).filter((name) => name.endsWith('.svelte'));
const uncovered = names.filter((name) => !examples.some((source) => source.includes('/src/components/' + name)));
if (uncovered.length) throw new Error('Add Storybook examples for ' + uncovered.join(', '));
console.log(`Examples cover all ${names.length} Svelte components.`);
