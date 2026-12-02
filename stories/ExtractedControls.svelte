<script lang="ts">
  import Breadcrumb from '../src/components/Breadcrumb.svelte';
  import Button from '../src/components/Button.svelte';
  import CopyableCodeBlock from '../src/components/CopyableCodeBlock.svelte';
  import GridToolbar from '../src/components/GridToolbar.svelte';
  import PasswordInput from '../src/components/PasswordInput.svelte';
  import RecordLink from '../src/components/RecordLink.svelte';
  import SkeletonCard from '../src/components/SkeletonCard.svelte';
  import StarPicker from '../src/components/StarPicker.svelte';
  import Stars from '../src/components/Stars.svelte';
  import StatusBadge from '../src/components/StatusBadge.svelte';
  import ToggleField from '../src/components/ToggleField.svelte';

  let { example, disabled = false, theme = 'light' }: {
    example: 'policies' | 'password' | 'catalog' | 'loading' | 'code';
    disabled?: boolean;
    theme?: 'light' | 'dark';
  } = $props();

  let checked = $state(true);
  let password = $state('');
  let rating = $state(3);
  let query = $state('');
  let message = $state('');
  const records = [
    { title: 'Field Notes', id: 'release-001', label: 'Published', tone: 'success' as const, rating: 4.5 },
    { title: 'Weather Desk', id: 'release-002', label: 'Draft', tone: 'neutral' as const, rating: 0 },
    { title: 'Photo Journal', id: 'release-003', label: 'Needs review', tone: 'warning' as const, rating: 3.2 },
  ];
  const filtered = $derived(records.filter((record) => record.title.toLowerCase().includes(query.trim().toLowerCase())));
</script>

<section class="example" data-theme={theme}>
  {#if example === 'policies'}
    <Breadcrumb parents={[{ href: '#workspace', label: 'Workspace' }, { href: '#policies', label: 'Policies' }]}
      current="Session settings" />
    <ToggleField label="Require verified email" help="Apply this requirement to new sessions." name="require_email"
      bind:checked {disabled} />
    <p role="status">{checked ? 'Requirement enabled' : 'Requirement disabled'}</p>
  {:else if example === 'password'}
    <form class="password-form" onsubmit={(event) => { event.preventDefault(); message = 'Form submitted'; }}>
      <label for="example-password">Password</label>
      <PasswordInput id="example-password" name="password" autocomplete="off" bind:value={password} {disabled} />
      <Button label="Submit demo" type="submit" {disabled} />
      <p role="status">{message}</p>
    </form>
  {:else if example === 'catalog'}
    <GridToolbar value={query} placeholder="Filter releases" oninput={(value) => { query = value; }} {disabled}>
      <Button label="Refresh releases" disabled={disabled} onclick={() => { message = 'Release list refreshed'; }} />
    </GridToolbar>
    <ul class="records">
      {#each filtered as record (record.id)}
        <li><div class="record-link"><RecordLink name={record.title} subtitle={record.id} href={'#' + record.id} /></div>
          <StatusBadge label={record.label} tone={record.tone} />
          <Stars value={record.rating} />
        </li>
      {:else}
        <li>No releases match the filter.</li>
      {/each}
    </ul>
    <StarPicker label="Your rating" value={rating} onchange={(value) => { rating = value; }} {disabled} />
    <p role="status">{message || rating + ' out of 5 selected'}</p>
  {:else if example === 'loading'}
    <div class="cards" role="status" aria-label="Loading catalog cards"><SkeletonCard /><SkeletonCard variant="tile" /></div>
  {:else}
    <CopyableCodeBlock label="Install the UI package" code={'npm install --save-exact https://github.com/T-REX-XP/blackcurrant-ui/releases/download/v1.6.0/blackcurrant-ui-1.6.0.tgz'} />
  {/if}
</section>

<style>
  .example { max-inline-size: 46rem; min-inline-size: 0; padding: 16px; background: var(--bg); color: var(--text); }
  p[role='status'] { color: var(--muted); margin-block: 12px 0; }
  .password-form { display: grid; gap: 8px; max-inline-size: 28rem; }
  .records { display: grid; gap: 8px; padding: 0; list-style: none; }
  .records li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 8px 0; border-block-end: 1px solid var(--line); }
  .record-link { flex: 1 1 8rem; min-inline-size: 0; }
  .cards { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; }
</style>
