import type { Meta, StoryObj } from '@storybook/svelte-vite';
import ReleaseGrid from './ReleaseGrid.svelte';

const meta = { title: 'Data/Release inventory', component: ReleaseGrid } satisfies Meta<typeof ReleaseGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithActionsAndImages: Story = {};
export const Loading: Story = { args: { mode: 'loading' } };
export const Empty: Story = { args: { mode: 'empty' } };
export const LocalizedSearch: Story = { args: { language: 'es', mode: 'filtered' } };
export const DarkMode: Story = { args: { theme: 'dark' } };
