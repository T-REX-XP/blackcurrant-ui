<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    title,
    lead = "",
    children,
  }: {
    title: string;
    kicker?: string;
    lead?: string;
    children?: Snippet;
  } = $props();
</script>

<header class="bc-page-header">
  <div class="bc-page-copy">
    <h1>{title}</h1>
    {#if lead}<p class="bc-page-lead">{lead}</p>{/if}
  </div>
  {#if children}<div class="bc-page-actions">{@render children()}</div>{/if}
</header>
