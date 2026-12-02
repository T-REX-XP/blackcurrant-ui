<script lang="ts">
  import type { Snippet } from "svelte";
  import SearchField from "./SearchField.svelte";

  let { children, search = true, disabled = false, value, placeholder = "Search records", translate, oninput }: {
    children?: Snippet;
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

<div class="grid-toolbar" inert={disabled}>
  {#if children}<div class="commands">{@render children()}</div>{/if}
  {#if search}
    <div class="search">
      <SearchField {value} {placeholder} {translate} oninput={change} bind:inputEl />
    </div>
  {/if}
</div>

<style>
  .grid-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 8px var(--bc-grid-cell-x, 12px);
    border-block: 1px solid var(--line);
  }
  .commands { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .search {
    flex: 1 1 16rem;
    min-width: 0;
    max-width: 25rem;
    margin-inline-start: auto;
  }
  @media (max-width: 600px) {
    .grid-toolbar { padding-inline: 0; }
    .search { flex-basis: 8rem; max-width: none; }
  }
</style>
