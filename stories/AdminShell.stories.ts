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

export const Listings: Story = { args: { initialView: 'Listings' } };
export const Mobile: Story = {
  parameters: { viewport: { options: { phone: { name: 'Phone', styles: { width: '390px', height: '844px' } } } } },
  globals: { viewport: { value: 'phone', isRotated: false } },
};
