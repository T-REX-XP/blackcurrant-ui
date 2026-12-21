<script lang="ts">
  import type { Snippet } from "svelte";
  import BetaTag from "./BetaTag.svelte";
  import "./brand-lockup.css";

  let { title, subtitle, icon, iconSrc, size = 32, href, beta = false, onExpand, expandLabel = "Expand navigation" }: {
    title: string;
    subtitle?: string;
    icon?: Snippet;
    iconSrc?: string;
    size?: number;
    href?: string;
    beta?: boolean;
    onExpand?: () => void;
    expandLabel?: string;
  } = $props();
</script>

{#snippet lockup()}
  {#if icon || iconSrc}
    <span class="bc-brand-mark" aria-hidden="true">
      {#if icon}{@render icon()}
      {:else}<img src={iconSrc} width={size} height={size} alt="" />{/if}
    </span>
  {/if}
  <span class="bc-brand-copy">
    <strong><span class="bc-brand-name">{title}</span> {#if beta}<BetaTag />{/if}</strong>
    {#if subtitle}<small>{subtitle}</small>{/if}
  </span>
{/snippet}

{#if onExpand}<button type="button" class="bc-brand-lockup" data-bc-sidebar-expand aria-expanded="false" aria-label={expandLabel} title={expandLabel} onclick={onExpand}>{@render lockup()}</button>
{:else if href}<a class="bc-brand-lockup" {href}>{@render lockup()}</a>
{:else}<span class="bc-brand-lockup">{@render lockup()}</span>{/if}
