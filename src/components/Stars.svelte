<script lang="ts">
  type Props = {
    value: number;
    size?: number;
    label?: string;
  };
  let { value, size = 14, label }: Props = $props();
  const rating = $derived(Number.isFinite(value) ? Math.min(5, Math.max(0, value)) : 0);
  const rounded = $derived(Math.round(rating));
  const aria = $derived(label ?? rating + " out of 5");
</script>

<span class="stars" style="--star-size: {size}px" role="img" aria-label={aria}>
  {#each [1, 2, 3, 4, 5] as i (i)}
    <svg
      class="star"
      class:filled={i <= rounded}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path
        d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.3l1.1-6.4L2.6 9.3l6.5-.9L12 2.5z"
        fill={i <= rounded ? "currentColor" : "none"}
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
    </svg>
  {/each}
</span>

<style>
  .stars {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    color: var(--accent);
  }
  .star {
    flex-shrink: 0;
    color: color-mix(in srgb, var(--muted) 45%, transparent);
  }
  .star.filled {
    color: var(--accent);
  }
</style>
