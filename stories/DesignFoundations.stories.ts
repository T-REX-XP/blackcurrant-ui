import type { Meta, StoryObj } from '@storybook/svelte-vite';
import DesignFoundations from './DesignFoundations.svelte';
const meta = { title: 'Foundations/Theme, type and icons', component: DesignFoundations } satisfies Meta<typeof DesignFoundations>;
export default meta;
export const Light: StoryObj<typeof meta> = {};
export const Dark: StoryObj<typeof meta> = { args: { mode: 'dark' } };
