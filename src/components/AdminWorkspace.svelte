<script lang="ts">
  import { onMount, tick, type Snippet } from "svelte";
  import BrandLockup from "./BrandLockup.svelte";
  import Button from "./Button.svelte";
  import GridActionIcon from "./GridActionIcon.svelte";
  import SearchField from "./SearchField.svelte";
  import "./admin.css";

  let {
    enabled,
    navigation,
    navigationLabel,
    openLabel,
    closeLabel,
    children,
    toolbar,
    sidebarLabels,
    sidebarToggleInRail = false,
    brand,
    search,
    account,
    onSidebarChange
  }: {
    enabled: boolean;
    navigation: Snippet<[Snippet?, (() => void)?]>;
    navigationLabel: string;
    openLabel: string;
    closeLabel: string;
    children: Snippet;
    toolbar?: Snippet;
    sidebarLabels?: { expand: string; collapse: string };
    sidebarToggleInRail?: boolean;
    brand?: { title: string; subtitle?: string; iconSrc: string; beta?: boolean };
    search?: { value: string; placeholder: string; oninput: (value: string) => void };
    account?: Snippet;
    onSidebarChange?: (compact: boolean) => void;
  } = $props();

  const drawerId = $props.id();
  const sidebarId = drawerId + "-sidebar";
  const preferenceKey = "blackcurrant.admin.sidebar.compact";
  let drawer: HTMLDialogElement | undefined = $state();
  let rail: HTMLElement | undefined = $state();
  let workspace: HTMLDivElement | undefined = $state();
  let open = $state(false);
  let compact = $state(false);

  onMount(() => {
    if (sidebarLabels) {
      try { compact = localStorage.getItem(preferenceKey) === "true"; } catch {}
    }
  });

  function setCompact(value: boolean) {
    compact = value;
    try { localStorage.setItem(preferenceKey, String(value)); } catch {}
    onSidebarChange?.(value);
  }

  export function expandSidebar() {
    if (compact) setCompact(false);
  }

  async function focusNavigationSearch() {
    if (rail?.getClientRects().length) expandSidebar();
    else if (!open) openNavigation();
    await tick();
    (open ? drawer : rail)?.querySelector<HTMLInputElement>(".bc-admin-rail-search input")?.focus();
  }

  async function expandFromLogo() {
    const keyboard = document.activeElement?.matches(":focus-visible");
    expandSidebar();
    await tick();
    if (keyboard) rail?.querySelector<HTMLButtonElement>(".bc-admin-sidebar-toggle")?.focus();
  }

  async function toggleSidebar(event: MouseEvent) {
    setCompact(!compact);
    if ((sidebarToggleInRail || brand) && compact && event.detail === 0) {
      await tick();
      rail?.querySelector<HTMLButtonElement>("[data-bc-sidebar-expand]")?.focus();
    }
  }

  function openNavigation() {
    drawer?.showModal();
    open = drawer?.open ?? false;
  }

  export function closeNavigation() {
    drawer?.close();
    open = false;
  }
</script>

{#snippet desktopToggle()}
  {#if sidebarLabels}
    {@const label = compact ? sidebarLabels.expand : sidebarLabels.collapse}
    <button type="button" class="bc-admin-sidebar-toggle" aria-controls={sidebarId}
      aria-expanded={!compact} aria-label={label} title={label} onclick={toggleSidebar}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></svg>
    </button>
  {/if}
{/snippet}

{#snippet brandedNavigation(desktop: boolean)}
  <div class="bc-admin-portal-rail">
    <div class="bc-admin-rail-brand">
      {#if brand}<BrandLockup {...brand} size={36} onExpand={desktop && compact ? expandFromLogo : undefined} expandLabel={sidebarLabels?.expand} />{/if}
      {#if desktop && !compact}{@render desktopToggle()}{/if}
    </div>
    {#if search}
      <div class="bc-admin-rail-search"><SearchField {...search} shape="rounded" shortcut="Ctrl+K" /></div>
      {#if desktop && compact}
        <div class="bc-admin-compact-search">
          <Button iconOnly label={search.placeholder} variant="ghost" onclick={focusNavigationSearch}>
            {#snippet icon()}<GridActionIcon name="search" />{/snippet}
          </Button>
        </div>
      {/if}
    {/if}
    <div class="bc-admin-rail-navigation">{@render navigation()}</div>
    {#if account}<div class="bc-admin-rail-account">{@render account()}</div>{/if}
  </div>
{/snippet}

<svelte:window onresize={() => {
  if (open && rail?.getClientRects().length) closeNavigation();
}} onkeydown={(event) => {
  if (!brand || !search || !enabled || event.defaultPrevented || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
  if (!workspace?.contains(document.activeElement) && !(document.activeElement === document.body && document.querySelector("[data-bc-portal]") === workspace)) return;
  event.preventDefault();
  void focusNavigationSearch();
}} />

<div bind:this={workspace} class:bc-admin-workspace={enabled} data-bc-admin={enabled ? "" : undefined} data-bc-portal={brand ? "" : undefined}
  data-compact-sidebar={enabled && sidebarLabels && compact ? "" : undefined}>
  {#if enabled}
    <aside bind:this={rail} class="bc-admin-rail bc-admin-desktop-nav" id={sidebarId} aria-label={navigationLabel}>
      {#if brand}{@render brandedNavigation(true)}{:else}{@render navigation(sidebarToggleInRail && !compact ? desktopToggle : undefined, sidebarToggleInRail && sidebarLabels && compact ? expandFromLogo : undefined)}{/if}
    </aside>
    <div class="bc-admin-mobile-bar">
      <button
        type="button"
        class="bc-admin-menu-button"
        aria-haspopup="dialog"
        aria-controls={drawerId}
        aria-expanded={open}
        onclick={openNavigation}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        {openLabel}
      </button>
    </div>
    <dialog
      bind:this={drawer}
      id={drawerId}
      class="bc-admin-rail bc-admin-drawer"
      aria-label={navigationLabel}
      onclose={() => { open = false; }}
    >
      <form method="dialog" class="bc-admin-drawer-head">
        <button type="submit" class="bc-admin-menu-button">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
          {closeLabel}
        </button>
      </form>
      {#if brand}{@render brandedNavigation(false)}{:else}{@render navigation()}{/if}
    </dialog>
  {/if}
  <div class:bc-admin-main={enabled}>
    {#if (enabled && sidebarLabels && !sidebarToggleInRail && !brand) || toolbar}
      <div class="bc-admin-workspace-toolbar">
        {#if enabled && sidebarLabels && !sidebarToggleInRail && !brand}{@render desktopToggle()}{/if}
        {@render toolbar?.()}
      </div>
    {/if}
    {@render children()}
  </div>
</div>
