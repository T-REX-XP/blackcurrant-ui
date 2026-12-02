import type { Meta, StoryObj } from "@storybook/svelte-vite";
import AppNavigation from "./AppNavigation.svelte";

const meta = {
  title: "Reference implementations/Sectioned side navigation",
  component: AppNavigation,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};
export const Dark: Story = { args: { theme: "dark" } };
export const MobileDrawer: Story = {
  globals: { viewport: { value: "mobile", isRotated: false } },
  parameters: { viewport: { options: { mobile: { name: "Phone", styles: { width: "375px", height: "720px" } } } } },
};
