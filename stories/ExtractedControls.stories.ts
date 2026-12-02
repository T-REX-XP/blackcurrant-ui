import type { Meta, StoryObj } from '@storybook/svelte-vite';
import ExtractedControls from './ExtractedControls.svelte';

const meta = { title: 'Reference implementations/BBID and App World', component: ExtractedControls } satisfies Meta<typeof ExtractedControls>;
export default meta;
type Story = StoryObj<typeof meta>;
export const BbidPolicySettings: Story = { args: { example: 'policies' } };
export const PasswordVisibility: Story = { args: { example: 'password' } };
export const PasswordDisabled: Story = { args: { example: 'password', disabled: true } };
export const AppWorldReleaseInventory: Story = { args: { example: 'catalog' } };
export const AppWorldReleaseInventoryDark: Story = { args: { example: 'catalog', theme: 'dark' } };
export const CatalogLoading: Story = { args: { example: 'loading' } };
export const CopyableCode: Story = { args: { example: 'code' } };
