import type { Meta, StoryObj } from '@storybook/svelte-vite';
import SettingsForm from './SettingsForm.svelte';

const meta = { title: 'Controls/Form fields', component: SettingsForm } satisfies Meta<typeof SettingsForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TextDropdownAndMultiselect: Story = { args: { mode: 'edit' } };
export const Validation: Story = { args: { mode: 'invalid' } };
export const Disabled: Story = { args: { mode: 'readonly' } };

export const Loading: Story = { args: { mode: 'loading' } };
