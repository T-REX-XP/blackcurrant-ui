<script lang="ts">
  import AdminWorkspace from "../src/components/AdminWorkspace.svelte";
  import BrandLockup from "../src/components/BrandLockup.svelte";
  import Breadcrumb from "../src/components/Breadcrumb.svelte";
  import IdentityMark from "../src/components/IdentityMark.svelte";
  import NavItem from "../src/components/NavItem.svelte";
  import NavSection from "../src/components/NavSection.svelte";
  import PageHeader from "../src/components/PageHeader.svelte";
  import SideNav from "../src/components/SideNav.svelte";
  import AccountMenu from "../src/components/AccountMenu.svelte";

  let { theme = "light" }: { theme?: "light" | "dark" } = $props();
  let active = $state("Users");
  let workspace: AdminWorkspace;

  const groups = [
    { label: "Workspace", collapsible: false, links: [
      { label: "Dashboard", path: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" },
    ] },
    { label: "Users and devices", links: [
      { label: "Users", path: "M4 20v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3M20 20v-3a4 4 0 0 0-3-4M13 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM16 5a3 3 0 0 1 0 6" },
      { label: "Devices", path: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 14h2" },
    ] },
    { label: "Access management", links: [
      { label: "Roles", path: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4" },
      { label: "Service policies", path: "M4 7h3m4 0h9M4 17h9m4 0h3M7 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm6 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" },
    ] },
  ];
</script>

<div class="surface" data-theme={theme}>
  <AdminWorkspace bind:this={workspace} enabled navigationLabel="Administration" openLabel="Open navigation"
    closeLabel="Close navigation" sidebarLabels={{ expand: "Expand navigation", collapse: "Collapse navigation" }}>
    {#snippet navigation()}
      <div class="rail-brand">
        <BrandLockup title="BlackCurrant ID" subtitle="Account administration" beta>
          {#snippet icon()}<IdentityMark />{/snippet}
        </BrandLockup>
      </div>
      <SideNav label="Workspace">
        {#each groups as group (group.label)}
          <NavSection label={group.label} collapsible={group.collapsible}>
            {#each group.links as link (link.label)}
              <NavItem label={link.label} href="#workspace" active={active === link.label} onclick={(event) => {
                event.preventDefault();
                active = link.label;
                workspace.closeNavigation();
              }}>
                {#snippet icon()}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
                    stroke-linecap="round" stroke-linejoin="round"><path d={link.path} /></svg>
                {/snippet}
              </NavItem>
            {/each}
          </NavSection>
        {/each}
      </SideNav>
    {/snippet}
    {#snippet toolbar()}
      <Breadcrumb parents={[{ href: "#workspace", label: "Administration" }]} current={active} />
    {/snippet}
    {#snippet children()}
      <main id="workspace">
        <PageHeader title={active}>
          <AccountMenu identity="Morgan Lee" role="Administrator" accountHref="#account" />
        </PageHeader>
      </main>
    {/snippet}
  </AdminWorkspace>
</div>

<style>
  .surface { min-height: 100dvh; --shell-header-height: 0px; }
  .rail-brand { padding: 0 8px 16px; }
</style>
