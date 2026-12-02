<script lang="ts">
  import type { Snippet } from "svelte";
  import "./admin.css";

  let { label, children, collapsible = true, open = $bindable(true) }: {
    label: string;
    children: Snippet;
    collapsible?: boolean;
    open?: boolean;
  } = $props();
  const contentId = $props.id();
</script>

<div class="bc-admin-nav-group bc-nav-section" role="group" aria-label={label}>
  {#if collapsible}
    <button class="bc-admin-nav-label section-toggle" type="button" aria-controls={contentId}
      aria-expanded={open} onclick={() => { open = !open; }}>
      {label}
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
  {:else}
    <span class="bc-admin-nav-label" aria-hidden="true">{label}</span>
  {/if}
  <div id={contentId} class="section-items" class:closed={collapsible && !open}>{@render children()}</div>
</div>

<style>
  .section-toggle.bc-admin-nav-label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    width: 100%;
    border: 0;
    border-radius: 6px;
    background: transparent;
    cursor: pointer;
    text-align: start;
  }
  .section-toggle:hover { background: var(--fill); }
  .section-toggle svg {
    width: 14px;
    height: 14px;
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .section-toggle[aria-expanded="false"] svg { rotate: -90deg; }
  .section-toggle[aria-expanded="false"]:dir(rtl) svg { rotate: 90deg; }
  .closed { display: none; }

  @media (max-width: 760px) {
    .section-toggle.bc-admin-nav-label { min-block-size: 40px; }
  }

  @media (min-width: 761px) {
    :global([data-compact-sidebar] .bc-admin-desktop-nav) .bc-nav-section {
      margin-block: 0;
      padding-block: 6px;
    }
    :global([data-compact-sidebar] .bc-admin-desktop-nav) :global(.bc-nav-section) + .bc-nav-section {
      border-block-start: 1px solid var(--line);
    }
    :global([data-compact-sidebar] .bc-admin-desktop-nav) .bc-admin-nav-label { display: none; }
    :global([data-compact-sidebar] .bc-admin-desktop-nav) .closed { display: block; }
  }
</style>
