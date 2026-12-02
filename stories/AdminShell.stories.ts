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

export const ListingsLoading: Story = { args: { initialView: 'Listings', gridMode: 'loading' } };
export const ListingsEmpty: Story = { args: { initialView: 'Listings', gridMode: 'empty' } };
export const ListingsNoMatches: Story = { args: { initialView: 'Listings', gridMode: 'filtered' } };
export const SettingsForm: Story = { args: { initialView: 'Application settings' } };
export const SettingsFormDark: Story = { args: { initialView: 'Application settings', initialTheme: 'dark' } };

export const Dashboard: Story = { args: { initialView: 'Dashboard' } };
export const DashboardDark: Story = { args: { initialView: 'Dashboard', initialTheme: 'dark' } };
