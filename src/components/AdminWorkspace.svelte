<script lang="ts">
  import { onMount, type Snippet } from "svelte";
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
    onSidebarChange
  }: {
    enabled: boolean;
    navigation: Snippet;
    navigationLabel: string;
    openLabel: string;
    closeLabel: string;
    children: Snippet;
    toolbar?: Snippet;
    sidebarLabels?: { expand: string; collapse: string };
    onSidebarChange?: (compact: boolean) => void;
  } = $props();

  const drawerId = $props.id();
  const sidebarId = drawerId + "-sidebar";
  const preferenceKey = "blackcurrant.admin.sidebar.compact";
  let drawer: HTMLDialogElement | undefined = $state();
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

  function openNavigation() {
    drawer?.showModal();
    open = drawer?.open ?? false;
  }

  export function closeNavigation() {
    drawer?.close();
    open = false;
  }
</script>

<svelte:window onresize={() => {
  if (open && !window.matchMedia("(max-width: 760px)").matches) closeNavigation();
}} />

<div class:bc-admin-workspace={enabled} data-bc-admin={enabled ? "" : undefined}
  data-compact-sidebar={enabled && sidebarLabels && compact ? "" : undefined}>
  {#if enabled}
    <aside class="bc-admin-rail bc-admin-desktop-nav" id={sidebarId} aria-label={navigationLabel}>
      {@render navigation()}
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
      {@render navigation()}
    </dialog>
  {/if}
  <div class:bc-admin-main={enabled}>
    {#if (enabled && sidebarLabels) || toolbar}
      <div class="bc-admin-workspace-toolbar">
        {#if enabled && sidebarLabels}
          {@const label = compact ? sidebarLabels.expand : sidebarLabels.collapse}
          <button type="button" class="bc-admin-sidebar-toggle" aria-controls={sidebarId}
            aria-expanded={!compact} aria-label={label} title={label} onclick={() => setCompact(!compact)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></svg>
          </button>
        {/if}
        {@render toolbar?.()}
      </div>
    {/if}
    {@render children()}
  </div>
</div>
