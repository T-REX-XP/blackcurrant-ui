import type { Preview } from '@storybook/svelte-vite';
import '../src/components/tokens.css';
import '../src/components/components.css';
import '../src/components/admin.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};
export default preview;
