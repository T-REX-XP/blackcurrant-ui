<script lang="ts">
  import Skeleton from "./Skeleton.svelte";

  type Props = { variant?: "default" | "tile" };
  let { variant = "default" }: Props = $props();
</script>

<div class="card" class:tile={variant === "tile"} aria-hidden="true">
  <div class="art">
    <Skeleton width="100%" height="100%" radius="0" />
  </div>
  <div class="meta">
    <Skeleton width="60px" height="10px" />
    <Skeleton width="80%" height="16px" />
    <Skeleton width="50%" height="12px" />
    {#if variant === "default"}
      <Skeleton width="100%" height="12px" />
      <Skeleton width="70%" height="12px" />
    {/if}
  </div>
</div>

<style>
  .card {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--bg-card);
    border: 1px solid var(--line-subtle);
    border-radius: var(--radius-lg);
    min-height: 140px;
  }
  .art {
    position: relative;
    height: 132px;
    overflow: hidden;
  }
  .art :global(.bc-skeleton) { position: absolute; inset: 0; }
  .meta {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 14px 16px 16px;
  }
  .tile {
    width: var(--tile-width, 220px);
    flex: 0 0 var(--tile-width, 220px);
    min-height: 0;
  }
  .tile .art { height: auto; min-height: 124px; aspect-ratio: 16 / 10; }
  .tile .meta { padding: 10px 12px 14px; }
</style>
