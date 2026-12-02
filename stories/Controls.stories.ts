import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Controls from './Controls.svelte';

const meta = { title: 'Patterns/Project controls', component: Controls } satisfies Meta<typeof Controls>;
export default meta;
export const Interactive: StoryObj<typeof meta> = {};
