import type { Meta, StoryObj } from "@storybook/svelte-vite";
import BrandLockup from "../src/components/BrandLockup.svelte";

const mark = new URL('./AppWorldMark.svg', import.meta.url).href;

const meta = {
  title: "Identity/Brand lockup",
  component: BrandLockup,
  args: {
    title: "BlackCurrant App World",
    subtitle: "by BlackCurrant",
    iconSrc: mark,
    beta: true,
  },
} satisfies Meta<typeof BrandLockup>;

export default meta;
type Story = StoryObj<typeof meta>;
export const LogoTitleSubtitle: Story = {};
export const HomeLink: Story = { args: { href: "#home", size: 40 } };
