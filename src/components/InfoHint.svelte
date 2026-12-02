<script lang="ts">
  import type { Snippet } from 'svelte';
  import './layouts.css';
  let { label, children }: { label: string; children: Snippet } = $props();
  let disclosure: HTMLDetailsElement;
  let trigger: HTMLElement;
</script>

<details class="bc-info-hint" bind:this={disclosure}>
  <summary bind:this={trigger} aria-label={label} title={label}>
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
      <circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10v1" />
    </svg>
  </summary>
  <aside class="bc-hint-body" aria-label={label}>{@render children()}</aside>
</details>

<svelte:document onpointerdown={(event) => {
  if (disclosure?.open && event.target instanceof Node && !disclosure.contains(event.target)) disclosure.open = false;
}} onkeydown={(event) => {
  if (event.key === 'Escape' && disclosure?.open && disclosure.contains(document.activeElement)) {
    event.preventDefault();
    disclosure.open = false;
    trigger?.focus();
  }
}} />
