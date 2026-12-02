<script lang="ts">
  import Button from '../src/components/Button.svelte';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  let { example }: { example: 'icon-text' | 'icon-only' | 'inline' | 'ai' } = $props();
  let lastAction = $state('');
</script>

{#if example === 'icon-text'}
  <div class="actions">
    <Button label="Create release" variant="primary" onclick={() => { lastAction = 'Create release'; }}>
      {#snippet icon()}<GridActionIcon name="plus" />{/snippet}
    </Button>
    <Button label="Refresh" onclick={() => { lastAction = 'Refresh'; }}>
      {#snippet icon()}<GridActionIcon name="refresh" />{/snippet}
    </Button>
    <Button label="Archive" variant="danger" disabled>
      {#snippet icon()}<GridActionIcon name="trash" />{/snippet}
    </Button>
  </div>
{:else if example === 'icon-only'}
  <div class="actions" role="group" aria-label="Release actions">
    <Button aria-label="Open release" title="Open release" size="sm" variant="ghost"
      onclick={() => { lastAction = 'Open release'; }}>
      {#snippet icon()}<GridActionIcon name="open" />{/snippet}
    </Button>
    <Button aria-label="Edit release" title="Edit release" size="sm" variant="ghost"
      onclick={() => { lastAction = 'Edit release'; }}>
      {#snippet icon()}<GridActionIcon name="edit" />{/snippet}
    </Button>
    <Button aria-label="Archive release" title="Archive release" size="sm" variant="danger"
      onclick={() => { lastAction = 'Archive release'; }}>
      {#snippet icon()}<GridActionIcon name="trash" />{/snippet}
    </Button>
  </div>
{:else if example === 'ai'}
  <div class="actions">
    <Button label="Suggest title with AI" variant="ai" onclick={() => { lastAction = 'Demo suggestion ready'; }}>
      {#snippet icon()}<GridActionIcon name="sparkles" />{/snippet}
    </Button>
    <Button label="Suggest title with AI" variant="ai" disabled>
      {#snippet icon()}<GridActionIcon name="sparkles" />{/snippet}
    </Button>
  </div>
{:else}
  <p>Weather Desk 2.4 <Button label="View history" size="sm" variant="ghost" href="#release-history">
    {#snippet icon()}<GridActionIcon name="history" />{/snippet}
  </Button></p>
  <span id="release-history">Release history</span>
{/if}
{#if lastAction}<p role="status">{lastAction}</p>{/if}

<style>
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
</style>
