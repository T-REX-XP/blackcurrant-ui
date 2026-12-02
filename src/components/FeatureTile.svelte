<script lang="ts">
  import type { Snippet } from 'svelte';
  import './layouts.css';
  let { title, description, href, icon, onclick }: {
    title: string;
    description: string;
    href?: string;
    icon?: Snippet;
    onclick?: () => void;
  } = $props();
</script>

{#snippet content()}
  {#if icon}<span class="bc-tile-icon" aria-hidden="true">{@render icon()}</span>{/if}
  <span><strong>{title}</strong><span class="bc-tile-description">{description}</span></span>
{/snippet}

{#if href}<a class="bc-feature-tile" {href}>{@render content()}</a>
{:else}<button type="button" class="bc-feature-tile" {onclick}>{@render content()}</button>{/if}
