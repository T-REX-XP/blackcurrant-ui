import type { Meta, StoryObj } from '@storybook/svelte-vite';
import { expect, userEvent, within } from 'storybook/test';
import ModalVariants from './ModalVariants.svelte';

const meta = { title: 'Feedback/Dialogs', component: ModalVariants } satisfies Meta<typeof ModalVariants>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DestructiveConfirmation: Story = {};
export const Alert: Story = { args: { kind: 'alert' } };
export const Prompt: Story = { args: { kind: 'prompt', theme: 'dark' } };
export const ConfirmationKeyboard: Story = {
  args: { startOpen: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Remove listing' });
    await userEvent.click(trigger);
    const dialog = within(canvas.getByRole('dialog', { name: 'Remove Classic Notes?' }));
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }));
    await expect(trigger).toHaveFocus();
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument();
    await expect(canvas.getByRole('status')).toHaveTextContent('Dismissed.');
    await userEvent.click(trigger);
    await userEvent.click(within(canvas.getByRole('dialog')).getByRole('button', { name: 'Remove listing' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('Listing removed.');
    await expect(trigger).toHaveFocus();
  },
};
