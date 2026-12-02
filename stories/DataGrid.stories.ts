import type { Meta, StoryObj } from '@storybook/svelte-vite';
import DataGrid from '../src/components/DataGrid.svelte';

const columns = [
  { id: 'name', header: 'Project', field: 'name', sortable: true },
  { id: 'environment', header: 'Environment', field: 'environment' },
];
const rows = Array.from({ length: 14 }, (_, index) => ({
  id: String(index),
  name: 'Project ' + String(index + 1).padStart(2, '0'),
  environment: index % 2 ? 'Staging' : 'Development',
}));
const meta = {
  title: 'Data/Data grid',
  component: DataGrid,
  args: {
    columns, rows, filterPlaceholder: 'Filter projects',
    emptyTitle: 'No projects available', emptyBody: 'Create a project to get started.',
    toolbarActions: [{ id: 'add', label: 'Create project', icon: 'plus', onaction: () => {} }],
    rowActions: [{ id: 'edit', label: 'Edit project', icon: 'edit', onaction: () => {} }],
  },
} satisfies Meta<typeof DataGrid>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Populated: Story = {};
export const Loading: Story = { args: { loading: true, rows: [] } };
export const Empty: Story = { args: { rows: [] } };
export const NoMatches: Story = { args: { filter: 'No matching project' } };
