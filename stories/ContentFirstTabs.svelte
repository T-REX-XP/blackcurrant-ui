<script lang="ts">
  import Button from '../src/components/Button.svelte';
  import Dialog from '../src/components/Dialog.svelte';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  import PageLayout from '../src/components/PageLayout.svelte';
  import Tabs from '../src/components/Tabs.svelte';
  import ThemeProvider from '../src/components/ThemeProvider.svelte';

  let { mode = 'light', example = 'page', compact = false }: {
    mode?: 'light' | 'dark';
    example?: 'page' | 'dialog';
    compact?: boolean;
  } = $props();

  let open = $state(false);
  const views = [
    { id: 'updates', label: 'Updates' },
    { id: 'saved', label: 'Saved apps' },
    { id: 'archive', label: 'Archived items', disabled: true },
  ];
  const sections = [
    { id: 'details', label: 'Details' },
    { id: 'artwork', label: 'Artwork' },
    { id: 'history', label: 'Publication history' },
  ];
</script>

<ThemeProvider {mode}>
  <div class="surface" class:compact>
    <PageLayout kind="form" title={example === 'page' ? 'My collection' : 'App settings'}>
      {#if example === 'page'}
        <Tabs variant="primary" label="Collection views" tabs={views}>
          {#snippet panel(id)}
            {#if id === 'updates'}
              <h2>Recent updates</h2>
              <p>Classic Notes and Hub2Watch have new releases.</p>
            {:else if id === 'saved'}
              <h2>Saved apps</h2>
              <p>Classic Notes is saved to your collection.</p>
            {/if}
          {/snippet}
        </Tabs>
      {:else}
        <div><Button label="Review listing" onclick={() => { open = true; }} /></div>
        <Dialog bind:open title="Review listing" closeLabel="Close dialog" width={compact ? '22rem' : '34rem'}>
          <Tabs variant="secondary" label="Listing sections" tabs={sections}>
            {#snippet icon(id)}
              <GridActionIcon name={id === 'artwork' ? 'image' : id === 'history' ? 'history' : 'edit'} />
            {/snippet}
            {#snippet panel(id)}
              {#if id === 'details'}<p>Classic Notes · Utilities</p>
              {:else if id === 'artwork'}<p>Three screenshots are ready for review.</p>
              {:else}<p>Version 1.4 is the current release.</p>{/if}
            {/snippet}
          </Tabs>
          {#snippet actions()}<Button label="Done" variant="primary" onclick={() => { open = false; }} />{/snippet}
        </Dialog>
      {/if}
    </PageLayout>
  </div>
</ThemeProvider>

<style>
  .surface { max-inline-size: 46rem; margin-inline: auto; padding: 20px; }
  .compact { max-inline-size: 24rem; }
  h2 { margin: 0 0 4px; font-size: 1.125rem; }
  p { margin: 0; color: var(--muted); line-height: 1.5; }
</style>
