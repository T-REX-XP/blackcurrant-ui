import type { Meta, StoryObj } from '@storybook/svelte-vite';
import CatalogSummary from './CatalogSummary.svelte';

const meta = { title: 'Patterns/Catalog summary', component: CatalogSummary } satisfies Meta<typeof CatalogSummary>;
export default meta;
export const Metrics: StoryObj<typeof meta> = {};
