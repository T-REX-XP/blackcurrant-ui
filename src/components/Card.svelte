<script lang="ts">
  import type { Snippet } from 'svelte';
  import Skeleton from './Skeleton.svelte';
  import './card.css';

  let { label, orientation = 'vertical', header, preview, children, footer,
    loading = false, loadingLabel = 'Loading', announceLoading = true, loadingContent }: {
    label: string;
    orientation?: 'vertical' | 'horizontal';
    header?: Snippet;
    preview?: Snippet;
    children?: Snippet;
    footer?: Snippet;
    loading?: boolean;
    loadingLabel?: string;
    announceLoading?: boolean;
    loadingContent?: Snippet;
  } = $props();
</script>

<article class="bc-card" data-orientation={orientation} aria-label={label}>
  {#if loading}
    {#if announceLoading}<span class="bc-card-status" role="status">{loadingLabel}</span>{/if}
    {#if loadingContent}{@render loadingContent()}
    {:else}
      {#if preview}<div class="bc-card-preview"><Skeleton height="100%" /></div>{/if}
      <div class="bc-card-content">
        {#if header}<Skeleton width="70%" height="20px" />{/if}
        {#if children}<Skeleton height="14px" /><Skeleton width="75%" height="14px" />{/if}
        {#if footer}<Skeleton width="6rem" height="var(--bc-control-height)" />{/if}
      </div>
    {/if}
  {:else}
    {#if preview}<div class="bc-card-preview">{@render preview()}</div>{/if}
    <div class="bc-card-content">
      {#if header}<header class="bc-card-header">{@render header()}</header>{/if}
      {#if children}<div class="bc-card-body">{@render children()}</div>{/if}
      {#if footer}<footer class="bc-card-footer">{@render footer()}</footer>{/if}
    </div>
  {/if}
</article>
