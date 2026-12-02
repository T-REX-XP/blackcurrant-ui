<script lang="ts">
  import EmptyState from '../src/components/EmptyState.svelte';
  import Skeleton from '../src/components/Skeleton.svelte';
  import PageHeader from '../src/components/PageHeader.svelte';
  import Button from '../src/components/Button.svelte';

  let { loading = false, error = false, theme = 'light' }: { loading?: boolean; error?: boolean; theme?: 'light' | 'dark' } = $props();
</script>

<section data-theme={theme} aria-label="Project states">
  <PageHeader title="Projects" lead="Organize application resources."><Button label="Create project" variant="primary" /></PageHeader>
  {#if loading}
    <div role="status" aria-label="Loading project list"><Skeleton height="36px" /><Skeleton height="36px" /></div>
  {:else if error}
    <EmptyState title="Could not load projects" body="Try loading the project list again.">
      <Button label="Retry" onclick={() => { error = false; }} />
    </EmptyState>
  {:else}
    <EmptyState title="No projects" body="Create a project to start organizing resources."><Button label="Create project" variant="primary" /></EmptyState>
  {/if}
</section>
<style>
  section { color: var(--text); background: var(--bg); padding: 18px; }
  [role='status'] { display: grid; gap: 8px; }
</style>
