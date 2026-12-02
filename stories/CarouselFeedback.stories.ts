import type { Meta, StoryObj } from '@storybook/svelte-vite';
import CarouselFeedback from './CarouselFeedback.svelte';

const meta = { title: 'Patterns/Carousel and feedback', component: CarouselFeedback } satisfies Meta<typeof CarouselFeedback>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Reviewers: Story = { args: { example: 'carousel' } };
export const MessageBarAndToasts: Story = { args: { example: 'feedback' } };
