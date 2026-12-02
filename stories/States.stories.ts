import type { Meta, StoryObj } from '@storybook/svelte-vite';
import States from './States.svelte';

const meta = { title: 'Patterns/Page states', component: States } satisfies Meta<typeof States>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Empty: Story = {};
export const Loading: Story = { args: { loading: true } };
export const Dark: Story = { args: { theme: 'dark' } };

export const Error: Story = { args: { error: true } };
