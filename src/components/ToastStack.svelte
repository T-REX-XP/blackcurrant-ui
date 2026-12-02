<script lang="ts">
  import Toast from './Toast.svelte';
  import type { ToastMessage } from './feedback.ts';

  let { items, label = 'Notifications', dismissLabel = 'Dismiss', ondismiss }: {
    items: ToastMessage[];
    label?: string;
    dismissLabel?: string;
    ondismiss?: (id: string) => void;
  } = $props();
</script>

<section class="stack" aria-label={label} hidden={items.length === 0}>
  {#each items as item (item.id)}
    <div><Toast {...item} {dismissLabel} {ondismiss} /></div>
  {/each}
</section>

<style>
  .stack {
    position: fixed;
    inset-block-end: 20px;
    inset-inline: 8px;
    z-index: var(--bc-layer-toast, 9999);
    display: grid;
    justify-items: center;
    gap: 8px;
    pointer-events: none;
  }
  .stack[hidden] { display: none; }
  .stack > div { max-inline-size: 100%; pointer-events: auto; }
  @media (min-width: 900px) and (min-aspect-ratio: 5 / 4) {
    .stack { inset-block-end: 24px; inset-inline-end: 24px; justify-items: end; }
  }
</style>
