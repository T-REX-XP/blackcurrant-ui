<script lang="ts">
  import Dialog from '../src/components/Dialog.svelte';
  import Button from '../src/components/Button.svelte';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  import SearchField from '../src/components/SearchField.svelte';
  import Select from '../src/components/Select.svelte';
  import SegmentedControl from '../src/components/SegmentedControl.svelte';

  let dialogOpen = $state(false);
  let environment = $state('staging');
  let view = $state('overview');
  let phrase = $state('');
  const environments = [{ value: 'staging', label: 'Staging' }, { value: 'production', label: 'Production' }];
  const views = [{ value: 'overview', label: 'Overview' }, { value: 'history', label: 'History' }];
</script>

<section aria-label="Project controls">
  <Select ariaLabel="Environment" options={environments} bind:value={environment} />
  <SearchField value={phrase} placeholder="Filter projects" oninput={(value) => { phrase = value; }} />
  <SegmentedControl label="Project sections" options={views} value={view} onchange={(value) => { view = value; }} />
  <div>
    <Button label="Archive project" onclick={() => { dialogOpen = true; }}>
      {#snippet icon()}<GridActionIcon name="trash" />{/snippet}
    </Button>
  </div>
</section>
<Dialog bind:open={dialogOpen} title="Archive project?" closeLabel="Close confirmation" descriptionId="archive-description">
  {#snippet children()}<p id="archive-description">Move the example project to the archive.</p>{/snippet}
  {#snippet actions()}
    <Button label="Cancel" variant="ghost" data-dialog-dismiss />
    <Button label="Archive" variant="danger" onclick={() => { dialogOpen = false; }} />
  {/snippet}
</Dialog>
<style>
  section { display: grid; width: min(100%, 28rem); gap: 12px; }
</style>
