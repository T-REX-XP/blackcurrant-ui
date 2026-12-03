import type { Meta, StoryObj } from '@storybook/svelte-vite';
import { expect, userEvent, within } from 'storybook/test';
import ContentFirstTabs from './ContentFirstTabs.svelte';

const meta = {
  title: 'Patterns/Content-first tabs',
  component: ContentFirstTabs,
  parameters: { docs: { description: { component: 'Primary tabs switch peer views. Secondary tabs divide one task into sections, with optional leading icons.' } } },
} satisfies Meta<typeof ContentFirstTabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PrimaryPage: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const updates = canvas.getByRole('tab', { name: 'Updates' });
    const saved = canvas.getByRole('tab', { name: 'Saved apps' });
    await userEvent.click(updates);
    await userEvent.keyboard('{End}');
    await expect(saved).toHaveFocus();
    await expect(saved).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel', { name: 'Saved apps' })).toBeVisible();
    await userEvent.keyboard('{ArrowRight}');
    await expect(updates).toHaveFocus();
  },
};

export const SecondarySettingsPage: Story = { args: { example: 'secondary' } };

export const SecondaryDialog: Story = {
  args: { example: 'dialog' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Review listing' }));
    const dialog = within(canvas.getByRole('dialog', { name: 'Review listing' }));
    await userEvent.click(dialog.getByRole('tab', { name: 'Artwork' }));
    await expect(dialog.getByRole('tabpanel', { name: 'Artwork' })).toBeVisible();
  },
};

export const DarkDialog: Story = {
  ...SecondaryDialog,
  args: { example: 'dialog', mode: 'dark' },
};
