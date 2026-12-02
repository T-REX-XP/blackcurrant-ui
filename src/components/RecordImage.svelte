<script lang="ts">
  let { name, src, alt = '', size = 32 }: {
    name: string;
    src?: string | null;
    alt?: string;
    size?: number;
  } = $props();
  import Skeleton from "./Skeleton.svelte";
  let loadedSrc = $state<string | null>(null);
  let failedSrc = $state<string | null>(null);
  const initial = $derived(Array.from(name.trim())[0]?.toLocaleUpperCase() ?? '?');
</script>

<span class="record-image" style:--record-image-size={size + 'px'}>
  {#if src && src !== failedSrc}
    {#key src}
      {#if loadedSrc !== src}<Skeleton width="100%" height="100%" />{/if}
      <img {src} {alt} loading="lazy" class:pending={loadedSrc !== src}
        onload={(event) => { loadedSrc = event.currentTarget.getAttribute('src'); }} onerror={(event) => { failedSrc = event.currentTarget.getAttribute('src'); }} />
    {/key}
  {:else}
    <span role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt || undefined}>{initial}</span>
  {/if}
</span>

<style>
  .record-image {
    position: relative; display: grid; place-items: center; flex: none; overflow: hidden;
    inline-size: var(--record-image-size); block-size: var(--record-image-size);
    border-radius: var(--radius-md); background: var(--fill); color: var(--text); font-weight: 650;
  }
  img.pending { position: absolute; inset: 0; opacity: 0; }
  img { inline-size: 100%; block-size: 100%; object-fit: contain; }
</style>
