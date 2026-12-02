<script lang="ts">
  import ThemeProvider from '../src/components/ThemeProvider.svelte';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  import Button from '../src/components/Button.svelte';
  let { mode = 'light' }: {mode?: 'light' | 'dark'} = $props();
</script>

<ThemeProvider {mode} palette={mode === 'light' ? {accent: '#17675c', onAccent: '#fff', soft: '#e2f2ed', focus: '#17675c'} :
  {accent: '#91d9cb', onAccent: '#142723', soft: '#233e39', focus: '#91d9cb'}}>
  <div class="sample">
    <p class="bc-type-display">Workspace overview</p>
    <p class="bc-type-title">Catalog tools</p>
    <p class="bc-type-subtitle">Release inventory</p>
    <p class="bc-type-body">Review releases before they appear in the store.</p>
    <p class="bc-type-caption">Last updated today</p>
    <div class="icons">
      <span><GridActionIcon name="edit" /> Edit · 16</span>
      <span><GridActionIcon name="view" size={20} /> View · 20</span>
      <span><GridActionIcon name="sparkles" size={24} /> Sparkles · 24</span>
    </div>
    <Button label="Create release" variant="primary" />
  </div>
</ThemeProvider>

<style>
  .sample { padding: 24px; }
  p { margin-block: 0 12px; }
  .icons { display: flex; flex-wrap: wrap; gap: 16px; margin-block: 16px; }
  .icons span { display: inline-flex; gap: 6px; align-items: center; }
</style>
