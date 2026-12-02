<script lang="ts">
  import AccountMenu from '../src/components/AccountMenu.svelte';
  import AdminWorkspace from '../src/components/AdminWorkspace.svelte';
  import BetaTag from '../src/components/BetaTag.svelte';
  import Button from '../src/components/Button.svelte';
  import DataGrid from '../src/components/DataGrid.svelte';
  import Footer from '../src/components/Footer.svelte';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  import LanguageSelect from '../src/components/LanguageSelect.svelte';
  import NewTabIcon from '../src/components/NewTabIcon.svelte';
  import PageHeader from '../src/components/PageHeader.svelte';
  import SideNav from '../src/components/SideNav.svelte';
  import Stat from '../src/components/Stat.svelte';
  import ThemeToggle from '../src/components/ThemeToggle.svelte';

  let { initialTheme = 'light' }: { initialTheme?: 'light' | 'dark' } = $props();
  let theme = $state<'light' | 'dark'>('light');
  let active = $state('Projects');
  let signedIn = $state(true);
  $effect(() => { theme = initialTheme; });
  const columns = [
    { id: 'name', header: 'Project', field: 'name', sortable: true },
    { id: 'environment', header: 'Environment', field: 'environment' },
  ];
  const rows = [
    { id: 'payments', name: 'Payments', environment: 'Production' },
    { id: 'billing', name: 'Billing', environment: 'Staging' },
    { id: 'sandbox', name: 'Sandbox', environment: 'Development' },
  ];
</script>

<section class="example-app" data-theme={theme}>
  <AdminWorkspace enabled navigationLabel="Administration" openLabel="Open navigation"
    closeLabel="Close navigation" sidebarLabels={{ expand: 'Expand navigation', collapse: 'Collapse navigation' }}>
    {#snippet navigation()}
      <SideNav label="Workspace">
        <div class="brand"><strong>Example workspace</strong><BetaTag /></div>
        {#each ['Projects', 'Activity'] as section (section)}
          <button type="button" class="bc-admin-nav-link" aria-current={active === section ? 'page' : undefined}
            onclick={() => { active = section; }}>{section}</button>
        {/each}
        <div class="preferences">
          <ThemeToggle {theme} onchange={(value) => { theme = value; }} />
          <LanguageSelect />
        </div>
      </SideNav>
    {/snippet}
    {#snippet toolbar()}
      <span>Workspace / {active}</span>
      {#if signedIn}
        <AccountMenu identity="Morgan Lee" role="Maintainer" accountHref="#account"
          dashboardHref="#workspace" onlogout={() => { signedIn = false; }} />
      {:else}
        <Button label="Sign in to demo" onclick={() => { signedIn = true; }} />
      {/if}
    {/snippet}
    {#snippet children()}
      <main id="workspace">
        <PageHeader title={active}>
          <Button href="https://github.com/T-REX-XP/blackcurrant-ui" aria-label="View component source">
            <NewTabIcon /> Component source
          </Button>
        </PageHeader>
        {#if active === 'Projects'}
          <div class="stats">
            <Stat label="Projects" value={rows.length} />
            <Stat label="Production" value={1} />
          </div>
          <DataGrid {rows} {columns} filterPlaceholder="Filter projects"
            toolbarActions={[{ id: 'refresh', label: 'Refresh projects', icon: 'refresh', onaction: () => {} }]}>
            {#snippet cell(row, column, defaultCell)}
              {#if column.id === 'name'}<span class="project-name"><GridActionIcon name="read" />{String(row.name)}</span>
              {:else}{@render defaultCell()}{/if}
            {/snippet}
          </DataGrid>
        {:else}
          <p>Project activity appears here after changes are recorded.</p>
        {/if}
        <Footer />
      </main>
    {/snippet}
  </AdminWorkspace>
</section>
<style>
  .example-app { background: var(--bg); color: var(--text); min-height: 100dvh; }
  .brand, .preferences, .project-name { display: flex; align-items: center; gap: 8px; }
  .brand, .preferences { padding: 12px; }
  .preferences { flex-wrap: wrap; }
  .stats { display: flex; flex-wrap: wrap; gap: 12px; margin-block: 12px; }
  .project-name :global(svg) { width: 16px; height: 16px; }
</style>
