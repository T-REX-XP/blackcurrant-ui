<script lang="ts">
  let { name, src, alt = '', size = 32 }: {
    name: string;
    src?: string | null;
    alt?: string;
    size?: number;
  } = $props();
  let failedSrc = $state<string | null>(null);
  const initial = $derived(Array.from(name.trim())[0]?.toLocaleUpperCase() ?? '?');
</script>

<span class="record-image" style:--record-image-size={size + 'px'}>
  {#if src && src !== failedSrc}
    {#key src}
      <img {src} {alt} loading="lazy" onerror={(event) => { failedSrc = event.currentTarget.getAttribute('src'); }} />
    {/key}
  {:else}
    <span role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt || undefined}>{initial}</span>
  {/if}
</span>

<style>
  .record-image {
    display: grid; place-items: center; flex: none; overflow: hidden;
    inline-size: var(--record-image-size); block-size: var(--record-image-size);
    border-radius: var(--radius-md); background: var(--fill); color: var(--text); font-weight: 650;
  }
  img { inline-size: 100%; block-size: 100%; object-fit: contain; }
</style>
