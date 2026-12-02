import type { Meta, StoryObj } from '@storybook/svelte-vite';
import CardsAndBadges from './CardsAndBadges.svelte';

const meta = { title: 'Patterns/Cards and badges', component: CardsAndBadges } satisfies Meta<typeof CardsAndBadges>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};
export const Loading: Story = { args: { loading: true } };
export const HorizontalDark: Story = { args: { orientation: 'horizontal', theme: 'dark' } };
