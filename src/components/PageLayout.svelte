<script lang="ts">
  import type { Snippet } from 'svelte';
  import PageHeader from './PageHeader.svelte';
  import './layouts.css';
  let { kind, title, lead, actions, children }: {
    kind: 'dashboard' | 'grid' | 'form';
    title: string;
    lead?: string;
    actions?: Snippet;
    children: Snippet;
  } = $props();
</script>

<div class="bc-page-layout" data-layout={kind}>
  {#if kind === 'dashboard'}
    <header class="bc-page-poster"><PageHeader {title} {lead}>{@render actions?.()}</PageHeader></header>
  {:else}
    <PageHeader {title} {lead}>{@render actions?.()}</PageHeader>
  {/if}
  <div class="bc-layout-body">{@render children()}</div>
</div>
