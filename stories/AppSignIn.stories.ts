import type { Meta, StoryObj } from "@storybook/svelte-vite";
import AppSignIn from "./AppSignIn.svelte";

const meta = {
  title: "Reference implementations/Account sign-in",
  component: AppSignIn,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppSignIn>;

export default meta;
type Story = StoryObj<typeof meta>;
export const EmailAndPassword: Story = {};
export const Busy: Story = { args: { variant: "busy" } };
export const InvalidCredentials: Story = { args: { variant: "error", dark: true } };
export const IdentityProvider: Story = { args: { variant: "identity" } };
