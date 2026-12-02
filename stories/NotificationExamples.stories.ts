import type { Meta, StoryObj } from '@storybook/svelte-vite';
import { expect, userEvent, within } from 'storybook/test';
import NotificationExamples from './NotificationExamples.svelte';

const meta = { title: 'Feedback/Notifications', component: NotificationExamples } satisfies Meta<typeof NotificationExamples>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Inbox: Story = {};
export const InboxKeyboard: Story = {
  args: { startOpen: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Notifications' });
    await userEvent.click(trigger);
    const panel = canvas.getByRole('region', { name: 'Notifications' });
    await expect(panel).toHaveFocus();
    await userEvent.click(within(panel).getByRole('button', { name: 'Mark all as read' }));
    await expect(within(panel).queryByRole('button', { name: 'Mark as read' })).not.toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
  },
};
export const Empty: Story = { args: { inboxState: 'empty' } };
export const Loading: Story = { args: { inboxState: 'loading' } };
export const Retry: Story = { args: { inboxState: 'error' } };
export const Toasts: Story = { args: { mode: 'toast', theme: 'dark' } };
