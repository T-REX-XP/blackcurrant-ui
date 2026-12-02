<script lang="ts">
  import ThemeProvider from '../src/components/ThemeProvider.svelte';
  import Card from '../src/components/Card.svelte';
  import CounterBadge from '../src/components/CounterBadge.svelte';
  import PresenceBadge from '../src/components/PresenceBadge.svelte';
  import Button from '../src/components/Button.svelte';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  let { loading = false, theme = 'light', orientation = 'vertical' }: {
    loading?: boolean; theme?: 'light' | 'dark'; orientation?: 'vertical' | 'horizontal';
  } = $props();
  let selected = $state(false);
  const statuses = ['available', 'away', 'busy', 'offline', 'unknown'] as const;
</script>

<ThemeProvider mode={theme}>
  <div class="cards">
    <Card label="Release review" {loading} {orientation} loadingLabel="Loading release review">
      {#snippet preview()}<div class="preview"><GridActionIcon name="read" size={32} /></div>{/snippet}
      {#snippet header()}<h2 class="bc-type-subtitle">Release review <CounterBadge count={124} label="124 pending reviews" /></h2>{/snippet}
      <p class="bc-type-body">Review releases before they appear in the catalog.</p>
      {#snippet footer()}<Button label="Review releases" onclick={() => { selected = true; }} />{/snippet}
    </Card>
    <Card label="Reviewer presence">
      {#snippet header()}<h2 class="bc-type-subtitle">Reviewer presence</h2>{/snippet}
      <ul>{#each statuses as status (status)}<li><PresenceBadge {status} label={status} /><span aria-hidden="true">{status}</span></li>{/each}</ul>
    </Card>
  </div>
  {#if selected}<p role="status">Review queue selected.</p>{/if}
</ThemeProvider>

<style>
  .cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%, 260px),1fr)); gap: 16px; padding: 16px; }
  .preview { min-block-size: 112px; display: grid; place-items: center; color: var(--accent); }
  ul { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
  li { display: flex; align-items: center; gap: 8px; text-transform: capitalize; }
  h2, p { margin: 0; }
</style>
