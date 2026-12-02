import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Authentication from './Authentication.svelte';

const meta = {
  title: 'Reference implementations/Authentication',
  component: Authentication,
} satisfies Meta<typeof Authentication>;
export default meta;
export const SignIn: StoryObj<typeof meta> = {};
