<script lang="ts">
  import Carousel from '../src/components/Carousel.svelte';
  import Avatar from '../src/components/Avatar.svelte';
  import Card from '../src/components/Card.svelte';
  import Button from '../src/components/Button.svelte';
  import MessageBar from '../src/components/MessageBar.svelte';
  import ToastStack from '../src/components/ToastStack.svelte';
  import type { ToastMessage } from '../src/components/feedback.ts';
  let { example }: { example: 'carousel' | 'feedback' } = $props();
  let inbox = $state(true);
  let toasts = $state<ToastMessage[]>([]);
  function notify() {
    toasts = [
      { id: 'release', title: 'Release queued', message: 'Weather Desk is waiting for review.', variant: 'success',
        action: { label: 'View queue', onaction: () => { toasts = []; inbox = true; } } },
      { id: 'processing', title: 'Processing package', message: 'Extracting application metadata.',
        progress: { label: 'Extraction progress', value: 64 } },
    ];
  }
</script>

{#if example === 'carousel'}
  <Carousel label="Release reviewers" slides={[{ id: 'morgan', label: 'Morgan Lee' }, { id: 'dana', label: 'Dana Reyes' }]}>
    {#snippet slide(item)}
      <Card label={item.label}>
        {#snippet header()}<Avatar name={item.label} size={48} presence={item.id === 'morgan' ? 'available' : 'away'}
          presenceLabel={item.id === 'morgan' ? 'Available' : 'Away'} />{/snippet}
        <h2 class="bc-type-subtitle">{item.label}</h2>
        <p>Catalog reviewer</p>
      </Card>
    {/snippet}
  </Carousel>
{:else}
  <section class="feedback" aria-label="Release feedback">
    {#if inbox}
      <MessageBar intent="warning" title="Review required" message="This release needs approval before publication."
        ondismiss={() => { inbox = false; }}>
        {#snippet actions()}<Button label="Start review" onclick={notify} />{/snippet}
      </MessageBar>
    {/if}
    <Button label="Show toasts" onclick={notify} />
    <ToastStack items={toasts} ondismiss={(id) => { toasts = toasts.filter(item => item.id !== id); }} />
  </section>
{/if}

<style>
  .feedback { display: grid; gap: 12px; justify-items: start; }
  h2, p { margin: 0; }
</style>
