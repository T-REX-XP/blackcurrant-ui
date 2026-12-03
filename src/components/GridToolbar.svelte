<script lang="ts">
  import type { Snippet } from "svelte";
  import SearchField from "./SearchField.svelte";

  let { children, flush = false, details, context, search = true, disabled = false, value, placeholder = "Search records", translate, oninput }: {
    children?: Snippet;
    flush?: boolean;
    details?: Snippet;
    context?: Snippet;
    search?: boolean;
    disabled?: boolean;
    value: string;
    placeholder?: string;
    translate?: (source: string) => string;
    oninput: (value: string) => void;
  } = $props();

  let inputEl: HTMLInputElement | null = $state(null);

  function change(value: string) {
    oninput(value);
    if (!value) inputEl?.focus();
  }
</script>

<div class="grid-toolbar" class:flush inert={disabled}>
  {#if children}<div class="commands">{@render children()}</div>{/if}
  {#if search}
    <div class="search">
      <SearchField {value} {placeholder} {translate} oninput={change} bind:inputEl />
    </div>
  {/if}
</div>
{#if details}<div class="commands toolbar-details" inert={disabled}>{@render details()}</div>{/if}
{#if context}<div class="commands toolbar-details">{@render context()}</div>{/if}

<style>
  .grid-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 8px var(--bc-grid-cell-x, 12px);
    border-block: 1px solid var(--line);
  }
  .grid-toolbar.flush { padding-inline: 0; border-block-start: 0; }
  .toolbar-details { padding-block: 8px; }
  .commands { min-inline-size: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .search {
    flex: 1 1 16rem;
    min-width: 0;
    max-width: 25rem;
    margin-inline-start: auto;
  }
  @media (max-width: 600px) {
    .grid-toolbar { padding-inline: 0; }
    .search { flex-basis: 8rem; max-width: none; }
    .flush .search { flex-basis: 100%; }
    .flush .search :global(.bc-search) { max-width: none; }
  }
</style>
