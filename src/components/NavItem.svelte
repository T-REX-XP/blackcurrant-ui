<script lang="ts">
  import type { Snippet } from "svelte";
  import "./admin.css";

  let { label, icon, href, active = false, onclick, external = false }: {
    label: string;
    icon?: Snippet;
    href: string;
    active?: boolean;
    onclick?: (event: MouseEvent) => void;
    external?: boolean;
  } = $props();
</script>

<a class="bc-admin-nav-link bc-nav-item" class:with-icon={!!icon} {href}
  aria-label={label} aria-current={active ? "page" : undefined} data-sidebar-tooltip={label}
  target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} {onclick}>
  {#if icon}<span class="nav-icon" aria-hidden="true">{@render icon()}</span>{/if}
  <span class="nav-text">{label}</span>
</a>

<style>
  .nav-icon { display: inline-flex; flex: none; }
  .nav-text { min-inline-size: 0; overflow-wrap: anywhere; }

  @media (min-width: 761px) {
    :global([data-compact-sidebar] .bc-admin-desktop-nav) .bc-nav-item {
      justify-content: center;
      padding-inline: 4px;
      text-align: center;
    }
    :global([data-compact-sidebar] .bc-admin-desktop-nav) .with-icon .nav-text { display: none; }
  }
</style>
