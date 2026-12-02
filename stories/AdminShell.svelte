<script lang="ts">
  import { tick } from 'svelte';
  import AccountMenu from '../src/components/AccountMenu.svelte';
  import AdminWorkspace from '../src/components/AdminWorkspace.svelte';
  import BrandLockup from '../src/components/BrandLockup.svelte';
  import Breadcrumb from '../src/components/Breadcrumb.svelte';
  import Button from '../src/components/Button.svelte';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  import NavItem from '../src/components/NavItem.svelte';
  import NavSection from '../src/components/NavSection.svelte';
  import NotificationPanel from '../src/components/NotificationPanel.svelte';
  import PageHeader from '../src/components/PageHeader.svelte';
  import SearchField from '../src/components/SearchField.svelte';
  import Select from '../src/components/Select.svelte';
  import SideNav from '../src/components/SideNav.svelte';
  import type { NotificationItem } from '../src/components/feedback';
  import SettingsForm from './SettingsForm.svelte';
  import ReleaseGrid from './ReleaseGrid.svelte';

  const worldMark = new URL('./AppWorldMark.svg', import.meta.url).href;

  type View = 'Listings' | 'Batch upload' | 'Application settings';
  type GridMode = 'ready' | 'loading' | 'empty' | 'filtered';
  let { initialTheme = 'light', initialView = 'Batch upload', gridMode = 'ready' }: {
    initialTheme?: 'light' | 'dark';
    initialView?: View;
    gridMode?: GridMode;
  } = $props();

  const id = $props.id();
  let active = $state<View>('Batch upload');
  $effect(() => { active = initialView; });
  let workspace: AdminWorkspace;
  let reference: HTMLDivElement;
  let content: HTMLElement;
  let applicationName = $state('');
  let query = $state('');
  let category = $state('utilities');
  let filePicker = $state<HTMLInputElement>();
  let folderPicker = $state<HTMLInputElement>();
  let packages = $state<string[]>([]);
  let result = $state('');
  let dragging = $state(false);

  const links = [
    { label: 'Listings', icon: 'view' },
    { label: 'Batch upload', icon: 'plus' },
    { label: 'Application settings', icon: 'edit' },
  ] as const;
  const filtered = $derived(links.filter(link => link.label.toLowerCase().includes(query.trim().toLowerCase())));
  const categories = [
    { value: 'utilities', label: 'Utilities' },
    { value: 'productivity', label: 'Productivity' },
    { value: 'travel', label: 'Travel' },
  ];
  let notices = $state<NotificationItem[]>([{
    id: 'release-ready', title: 'Release ready for review', detail: 'Weather Desk 2.4.0',
    createdAt: '2026-11-28T10:00:00Z', dateLabel: 'Nov 28', tone: 'info', read: false,
  }]);

  function selectView(view: View) {
    active = view;
    query = '';
    workspace.closeNavigation();
    void tick().then(() => content?.focus());
  }

  function addPackages(files: FileList | null) {
    const incoming = Array.from(files ?? []);
    const accepted = incoming.filter(file => /\.bar$/i.test(file.name)).map(file => file.webkitRelativePath || file.name);
    packages = [...new Set([...packages, ...accepted])];
    const ignored = incoming.length - accepted.length;
    result = incoming.length ? [accepted.length ? accepted.length + ' packages selected.' : '', ignored ? ignored + ' non-BAR files skipped.' : ''].filter(Boolean).join(' ') : '';
  }
</script>

<svelte:window onkeydown={(event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && (reference?.contains(document.activeElement) || document.activeElement === document.body && document.querySelector('.reference') === reference) && reference?.querySelector('.bc-admin-desktop-nav')?.getClientRects().length) {
    event.preventDefault();
    workspace.expandSidebar();
    void tick().then(() => reference.querySelector<HTMLInputElement>('.bc-admin-desktop-nav input')?.focus());
  }
}} />

<div bind:this={reference} class="reference" data-theme={initialTheme}>
  <AdminWorkspace bind:this={workspace} enabled navigationLabel="App World administration"
    openLabel="Open navigation" closeLabel="Close navigation"
    sidebarLabels={{ expand: 'Expand navigation', collapse: 'Collapse navigation' }}>
    {#snippet navigation()}
      <div class="rail">
        <BrandLockup title="BlackCurrant App World" subtitle="by BlackCurrant" iconSrc={worldMark} size={36} beta />
        <div class="navigator">
          <SearchField value={query} placeholder="Search sections" shape="rounded" shortcut="Ctrl+K"
            oninput={(value) => { query = value; }} />
        </div>
        <SideNav label="Admin portal">
          <NavSection label="Catalog">
            {#each filtered as link (link.label)}
              <NavItem label={link.label} href={'#' + id + '-workspace'} active={active === link.label}
                onclick={(event) => { event.preventDefault(); selectView(link.label); }}>
                {#snippet icon()}<GridActionIcon name={link.icon} />{/snippet}
              </NavItem>
            {:else}
              <p class="muted">No sections match.</p>
            {/each}
          </NavSection>
          <NavSection label="Account">
            <NavItem label="BlackCurrant ID" href="https://bbid.blackcurrant.cloud/" external>
              {#snippet icon()}<GridActionIcon name="external" />{/snippet}
            </NavItem>
          </NavSection>
        </SideNav>
        <div class="account">
          <AccountMenu identity="Morgan Lee" role="Administrator" accountHref="https://bbid.blackcurrant.cloud/account" />
        </div>
      </div>
    {/snippet}
    {#snippet toolbar()}
      <Breadcrumb parents={[]} current={active} />
      <div class="utilities">
        <NotificationPanel items={notices} onmarkread={(id) => {
          notices = notices.map(item => item.id === id ? { ...item, read: true } : item);
        }} onmarkall={() => { notices = notices.map(item => ({ ...item, read: true })); }} />
      </div>
    {/snippet}
    {#snippet children()}
      <main bind:this={content} tabindex="-1" id={id + '-workspace'}>
        <PageHeader title={active} />
        {#if active === 'Batch upload'}
          <section class="task" aria-labelledby={id + '-upload'}>
            <h2 id={id + '-upload'}>Batch package upload</h2>
            <p class="muted">Select BAR packages and review the queue. Files stay in this preview.</p>
            <div class="category">
              <label for={id + '-category'}>Default category for new apps</label>
              <Select id={id + '-category'} ariaLabel="Default category for new apps" options={categories} bind:value={category} />
            </div>
            <input hidden type="file" accept=".bar" multiple bind:this={filePicker}
              onchange={() => { if (filePicker) { addPackages(filePicker.files); filePicker.value = ''; } }} />
            <input hidden type="file" webkitdirectory multiple bind:this={folderPicker}
              onchange={() => { if (folderPicker) { addPackages(folderPicker.files); folderPicker.value = ''; } }} />
            <button type="button" class="dropzone" class:dragging onclick={() => filePicker?.click()}
              ondragover={(event) => { event.preventDefault(); dragging = true; }}
              ondragleave={() => { dragging = false; }}
              ondrop={(event) => { event.preventDefault(); dragging = false; addPackages(event.dataTransfer?.files ?? null); }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 16V3m-5 5 5-5 5 5M3 16v4a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-4" />
              </svg>
              <strong>Drop BAR files here or browse files</strong>
            </button>
            <div class="queue-actions">
              <Button label="Choose folder" variant="ghost" onclick={() => folderPicker?.click()} />
              {#if packages.length}<Button label="Clear queue" onclick={() => { packages = []; result = 'Queue cleared.'; }} />{/if}
            </div>
            {#if result}<p role="status">{result}</p>{/if}
            {#if packages.length}
              <ul aria-label="Selected packages">{#each packages as name (name)}<li>{name}</li>{/each}</ul>
            {/if}
          </section>
        {:else}
          {#if active === 'Listings'}
            <ReleaseGrid theme={initialTheme} mode={gridMode} embedded onedit={(name) => {
              applicationName = name ?? '';
              selectView('Application settings');
            }} />
          {:else}
            {#key applicationName}
              <SettingsForm embedded initialName={applicationName} onexit={() => selectView('Listings')} />
            {/key}
          {/if}
        {/if}
        <footer>
          <a href="https://bbid.blackcurrant.cloud/our-mission">Our mission</a>
          <a href="https://bbid.blackcurrant.cloud/disclaimer">Disclaimer</a>
        </footer>
      </main>
    {/snippet}
  </AdminWorkspace>
</div>

<style>
  /* App World's workspace palette, scoped to this reference. */
  .reference {
    --shell-header-height: 0px;
    --bc-page-title-size: 24px;
    --bc-canvas: #fff;
    --bc-surface: #fff;
    --bc-surface-subtle: #f7f7f8;
    --bc-border: #e6e8eb;
    --bc-control-border: #84909c;
    --bc-text: #171a20;
    --bc-muted: #65768b;
    --bc-action: #16181a;
    --bc-on-action: #fff;
    --bc-accent-soft: #e9edef;
    --bc-focus: #53698b;
    --bg: var(--bc-canvas);
    --bg-card: var(--bc-surface);
    --bg-elev: var(--bc-surface-subtle);
    --text: var(--bc-text);
    --ink: var(--bc-text);
    --muted: var(--bc-muted);
    --line: var(--bc-border);
    --fill: var(--bc-surface-subtle);
    --soft: var(--bc-accent-soft);
    --accent: var(--bc-action);
    --on-accent: var(--bc-on-action);
    --input-border: var(--bc-control-border);
    color: var(--text);
    background: var(--bg-card);
  }
  .reference[data-theme='dark'] {
    --bc-canvas: #141518;
    --bc-surface: #141518;
    --bc-surface-subtle: #1c1d20;
    --bc-border: #34363c;
    --bc-control-border: #6a7580;
    --bc-text: #f0f1f3;
    --bc-muted: #a2acbb;
    --bc-action: #f0f1f3;
    --bc-on-action: #181a1d;
    --bc-accent-soft: #2d3035;
    --bc-focus: #aabfdb;
  }
  .reference :global([data-bc-admin]) { --admin-rail-width: clamp(216px, 22vw, 296px); --admin-inset: clamp(18px, 3vw, 48px); --admin-rail-surface: var(--fill); }
  .reference :global(.bc-admin-main) { padding-block-start: 20px; }
  .reference :global(.bc-admin-desktop-nav) { margin: 8px; top: 8px; height: calc(100dvh - 16px); border-radius: 12px; border: 1px solid var(--line); }
  .reference :global(.bc-admin-workspace-toolbar .portal-breadcrumb) { margin: 0; }
  :global(.sbdocs) .reference :global(.bc-admin-workspace) { min-height: 640px; }
  :global(.sbdocs) .reference :global(.bc-admin-desktop-nav) { position: static; height: auto; align-self: stretch; }
  @media (max-width: 760px) {
    .reference :global([data-bc-admin]) { --admin-inset: 16px; }
  }
  .rail { display: flex; flex-direction: column; min-height: 100%; gap: 16px; }
  .navigator { padding-block: 2px; }
  .account { margin-block-start: auto; }
  .account :global(details) { max-inline-size: 100%; }
  .utilities { margin-inline-start: auto; }
  .task { padding: clamp(12px, 2vw, 24px); }
  h2 { margin: 0 0 8px; font-size: 18px; }
  .muted, .category label { color: var(--muted); font-size: 14px; }
  .muted { margin: 0 0 20px; }
  .category { display: grid; gap: 8px; max-inline-size: 280px; margin-block-end: 16px; }
  .dropzone { inline-size: 100%; min-block-size: 163px; display: grid; place-content: center; justify-items: center;
    gap: 12px; padding: 18px; border: 2px dashed var(--line); border-radius: 12px;
    background: var(--bg-card); color: var(--text); font: inherit; cursor: pointer; }
  .dropzone svg { color: var(--muted); }
  .dropzone:is(:hover, .dragging) { background: var(--fill); border-color: var(--muted); }
  .queue-actions, footer { display: flex; flex-wrap: wrap; gap: 12px; margin-block-start: 12px; }
  footer { margin-block-start: 24px; padding-block-start: 16px; border-block-start: 1px solid var(--line); font-size: 13px; }
  footer a { color: var(--muted); }
  li { overflow-wrap: anywhere; }
  :global([data-compact-sidebar] .bc-admin-desktop-nav) .navigator { display: none; }
  :global([data-compact-sidebar] .bc-admin-desktop-nav) .account { display: none; }
</style>
