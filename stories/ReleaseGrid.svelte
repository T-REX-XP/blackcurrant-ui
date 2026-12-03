<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { tick } from 'svelte';
  import ReleasePlaceholder from './ReleasePlaceholder.svelte';
  import Skeleton from '../src/components/Skeleton.svelte';
  import Card from '../src/components/Card.svelte';
  import EmptyState from '../src/components/EmptyState.svelte';
  import Select from '../src/components/Select.svelte';
  import Button from '../src/components/Button.svelte';
  import DataGrid from '../src/components/DataGrid.svelte';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  import GridToolbar from '../src/components/GridToolbar.svelte';
  import RecordImage from '../src/components/RecordImage.svelte';
  import RecordLink from '../src/components/RecordLink.svelte';
  import StatusBadge from '../src/components/StatusBadge.svelte';
  import type { DataGridColumnDef } from '../src/components/data-grid.ts';

  let { mode = 'ready', theme = 'light', language = 'en', embedded = false, presentations = false, onedit }: {
    mode?: 'ready' | 'loading' | 'empty' | 'filtered' | 'failed';
    theme?: 'light' | 'dark';
    language?: 'en' | 'es';
    embedded?: boolean;
    presentations?: boolean;
    onedit?: (name?: string) => void;
  } = $props();

  const artwork = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" rx="8" fill="#58458b"/><circle cx="19" cy="19" r="7" fill="#ffdd90"/><path d="M25 25a6 6 0 0 1 11 2 4 4 0 0 1-1 8H16a5 5 0 0 1 0-10c3-5 8-4 9 0Z" fill="#fff"/></svg>'
  );
  const releases = [
    { id: 'weather', name: 'Weather Desk', identity: 'com.example.weather', icon: artwork, version: '2.4.0', owner: 'Northstar Studio', status: 'Published', updated: '2026-11-28' },
    { id: 'notes', name: 'Field Notes', identity: 'com.example.notes', version: '1.8.2', owner: 'Paper Trail', status: 'In review', updated: '2026-11-27' },
    { id: 'photo', name: 'Photo Journal', identity: 'com.example.photo', icon: 'data:image/png;base64,invalid', version: '3.2.1', owner: 'Northstar Studio', status: 'Draft', updated: '2026-11-26' },
    { id: 'metro', name: 'Metro Map', identity: 'com.example.metro', version: '4.1.0', owner: 'City Grid', status: 'Published', updated: '2026-11-23' },
    { id: 'radio', name: 'Pocket Radio', identity: 'com.example.radio', version: '2.3.8', owner: 'Night Signal', status: 'Draft', updated: '2026-11-22' },
    { id: 'timer', name: 'Workshop Timer', identity: 'com.example.timer', version: '1.5.0', owner: 'Paper Trail', status: 'In review', updated: '2026-11-21' },
  ];
  const id = $props.id();
  const detailsId = id + '-release-details';
  let presentation = $state<'table' | 'list' | 'tiles'>('tiles');
  let retried = $state(false);
  const failed = $derived(mode === 'failed' && !retried);
  const views = [{ value: 'tiles', label: 'Tiles' }, { value: 'list', label: 'List' }, { value: 'table', label: 'Table' }];
  let query = $state<string | undefined>(undefined);
  let selectedIds = $state(new Set<string>());
  let message = $state('');
  let details = $state('');
  let detailsHeading = $state<HTMLHeadingElement>();
  const rows = $derived(mode === 'loading' || mode === 'empty' ? [] : releases);
  const filter = $derived(query ?? (mode === 'filtered' ? 'Unlisted application' : ''));
  const columns: DataGridColumnDef[] = [
    { id: 'app', header: 'Application', field: 'name', sortable: true },
    { id: 'owner', header: 'Publisher', field: 'owner', sortable: true },
    { id: 'version', header: 'Version', field: 'version' },
    { id: 'status', header: 'Status', field: 'status', sortable: true },
    { id: 'updated', header: 'Updated', field: 'updated', sortable: true },
  ];
  const translations: Record<string, string> = {
    'Clear search': 'Borrar búsqueda',
    'Search releases': 'Buscar versiones',
  };
  const translateToolbar = (source: string) => language === 'es' ? translations[source] ?? source : source;

  function select(ids: string[], checked: boolean) {
    const next = new Set(selectedIds);
    for (const id of ids) {
      if (checked) next.add(id);
      else next.delete(id);
    }
    selectedIds = next;
  }

  async function openRecord(name: string) {
    details = name;
    await tick();
    detailsHeading?.focus();
  }

  const rowActions: NonNullable<ComponentProps<typeof DataGrid>['rowActions']> = [
    { id: 'open', label: 'Open release', icon: 'open', onaction: (row) => void openRecord(String(row.name)) },
    { id: 'edit', label: 'Edit release', icon: 'edit', onaction: (row) => { if (onedit) onedit(String(row.name)); else message = 'Editing ' + row.name; } },
    { id: 'archive', label: 'Archive release', icon: 'trash', variant: 'danger',
      visible: (row) => row.status !== 'Published', onaction: (row) => { message = 'Archive requested for ' + row.name; } },
  ];
</script>

{#snippet loadFailed()}
  <EmptyState title="Could not load releases" body="Try loading the collection again.">
    {#snippet illustration()}
      <svg viewBox="0 0 160 100" fill="none" stroke-width="2" aria-hidden="true">
        <path d="M22 80h116" stroke="var(--placeholder-soft)" />
        <rect x="36" y="21" width="72" height="58" rx="8" fill="var(--placeholder-surface)" stroke="var(--placeholder-ink)" />
        <path d="M45 33h53M45 44h30M45 56h23" stroke="var(--placeholder-soft)" stroke-linecap="round" />
        <circle cx="109" cy="63" r="20" fill="var(--placeholder-soft)" stroke="var(--placeholder-accent)" />
        <path d="M109 51v13m0 7v2" stroke="var(--placeholder-accent)" stroke-linecap="round" />
      </svg>
    {/snippet}
    <Button label="Retry" onclick={() => retried = true} />
  </EmptyState>
{/snippet}

<section class="inventory" class:embedded data-theme={embedded ? undefined : theme} aria-label="App World releases">
  {#if !embedded}<h2>App World releases</h2>{/if}
  <GridToolbar flush={presentations} value={filter} placeholder={translateToolbar('Search releases')} translate={translateToolbar}
    oninput={(value) => { query = value; }} disabled={mode === 'loading'}>
    <Button iconOnly label={embedded ? "Register application" : "Create release"} variant="primary" onclick={() => { if (onedit) onedit(); else message = 'Create release selected'; }}>
      {#snippet icon()}<GridActionIcon name="plus" />{/snippet}
    </Button>
    <Button iconOnly aria-label="Refresh releases" title="Refresh releases" onclick={() => { message = 'Release list refreshed'; }}>
      {#snippet icon()}<GridActionIcon name="refresh" />{/snippet}
    </Button>
    {#if presentations}
      <Select fit ariaLabel="View" value={presentation} options={views} onchange={(view) => presentation = view as typeof presentation} />
    {/if}
    {#if selectedIds.size}<span class="selected" aria-live="polite">{selectedIds.size} selected</span>{/if}
  </GridToolbar>
  <DataGrid {columns} {rows} {rowActions} pageSize={4} {filter}
    presentation={presentations ? presentation : 'table'} failure={failed ? loadFailed : undefined}
    filterEnabled={false} selectable {selectedIds} loading={mode === 'loading'}
    emptyTitle="No releases yet" emptyBody="Create a release to get started."
    noResultsTitle="No releases match"
    onselectrow={(id, checked) => select([id], checked)} onselectpage={select}>
    {#snippet record(row, selection)}
      <Card label={String(row.name)}>
        {#snippet header()}
          <div class="app-cell">
            <RecordImage name={String(row.name)} src={String(row.icon ?? '')} size={40} />
            <RecordLink name={String(row.name)} subtitle={String(row.identity)} href={'#' + row.id} />
            {@render selection()}
          </div>
        {/snippet}
        <StatusBadge label={String(row.status)} tone={row.status === 'Published' ? 'success' : 'neutral'} />
      </Card>
    {/snippet}
    {#snippet empty()}
      <ReleasePlaceholder filtered={false} onaction={() => { if (onedit) onedit(); else message = 'Register application selected'; }} />
    {/snippet}
    {#snippet noResults()}
      <ReleasePlaceholder filtered onaction={() => { query = ''; }} />
    {/snippet}
    {#snippet loadingCell(column)}
      {#if column.id === 'app'}
        <div class="app-cell">
          <Skeleton width="32px" height="32px" />
          <div class="loading-record"><Skeleton width="75%" height="14px" /><Skeleton width="90%" height="11px" /></div>
        </div>
      {:else if column.id === 'status'}<Skeleton width="4.25rem" height="24px" radius="var(--radius-full)" />
      {:else}<Skeleton width="70%" height="14px" />{/if}
    {/snippet}
    {#snippet cell(row, column, defaultCell)}
      {#if column.id === 'app'}
        <div class="app-cell">
          <RecordImage name={String(row.name)} src={typeof row.icon === 'string' ? row.icon : undefined} />
          <RecordLink name={String(row.name)} subtitle={String(row.identity)} href={'#' + detailsId} />
        </div>
      {:else if column.id === 'status'}
        <StatusBadge label={String(row.status)} tone={row.status === 'Published' ? 'success' : row.status === 'In review' ? 'warning' : 'neutral'} />
      {:else}
        {@render defaultCell()}
      {/if}
    {/snippet}
  </DataGrid>
  <section class="details" id={detailsId}>
    {#if details}<h3 tabindex="-1" bind:this={detailsHeading}>{details}</h3>{/if}
    {#if message}<p role="status">{message}</p>{/if}
  </section>
</section>

<style>
  .inventory { max-inline-size: 80rem; padding: 16px; background: var(--bg); color: var(--text); }
  h2 { margin-block: 0 12px; }
  .selected { color: var(--muted); font-size: .875rem; }
  .loading-record { flex: 1; min-inline-size: 0; display: grid; gap: 5px; }
  .app-cell { display: flex; align-items: center; gap: 8px; min-inline-size: 0; }
  .embedded { max-inline-size: none; padding: 0; }
  .details:not(:empty) { margin-block-start: 16px; }
</style>
