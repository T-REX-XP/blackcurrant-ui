import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Button from '../src/components/Button.svelte';

const meta = { title: 'Controls/Button', component: Button, args: { label: 'Save changes' } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = { args: { variant: 'primary' } };
export const Secondary: Story = { args: { variant: 'soft', label: 'Cancel' } };
export const Destructive: Story = { args: { variant: 'danger', label: 'Delete project' } };
export const Disabled: Story = { args: { variant: 'primary', disabled: true } };
