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

export const SharedPresentations: Story = { args: { presentations: true } };
export const SharedPresentationsCompact: Story = {
  args: { presentations: true, theme: 'dark' },
  parameters: { viewport: { options: { q10: { name: 'BB10 Q10', styles: { width: '720px', height: '720px' } } } }, layout: 'fullscreen' },
  globals: { viewport: { value: 'q10', isRotated: false } }
};
export const TilesLoading: Story = { args: { presentations: true, mode: 'loading' } };
export const TilesEmpty: Story = { args: { presentations: true, mode: 'empty' } };
export const TilesFiltered: Story = { args: { presentations: true, mode: 'filtered' } };
export const TilesFailed: Story = { args: { presentations: true, mode: 'failed' } };
