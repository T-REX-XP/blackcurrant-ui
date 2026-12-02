import type { Meta, StoryObj } from '@storybook/svelte-vite';
import ButtonVariants from './ButtonVariants.svelte';

const meta = { title: 'Controls/Button patterns', component: ButtonVariants } satisfies Meta<typeof ButtonVariants>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithIcons: Story = { args: { example: 'icon-text' } };
export const IconOnly: Story = { args: { example: 'icon-only' } };
export const InlineLink: Story = { args: { example: 'inline' } };

export const AIAction: Story = { args: { example: 'ai' } };
