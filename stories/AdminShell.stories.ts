import type { Meta, StoryObj } from '@storybook/svelte-vite';
import AdminShell from './AdminShell.svelte';

const meta = {
  title: 'Reference implementations/Admin workspace',
  component: AdminShell,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AdminShell>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};
export const Dark: Story = { args: { initialTheme: 'dark' } };
