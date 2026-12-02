<script lang="ts">
  import type { Snippet } from "svelte";
  let { label, children }: { label: string; children: Snippet } = $props();
</script>

<nav class="bc-side-nav" aria-label={label}>{@render children()}</nav>
