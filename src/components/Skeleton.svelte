<script lang="ts">
  type Props = {
    width?: string;
    height?: string;
    radius?: string;
    circle?: boolean;
    inline?: boolean;
  };
  let {
    width = "100%",
    height = "16px",
    radius,
    circle = false,
    inline = false,
  }: Props = $props();

  const r = $derived(circle ? "9999px" : (radius ?? "var(--radius-sm)"));
</script>

<span
  class="skeleton"
  class:inline
  style:width={circle ? height : width}
  style:height
  style:border-radius={r}
  aria-hidden="true"
></span>

<style>
  .skeleton {
    display: block;
    background: linear-gradient(
      90deg,
      color-mix(in srgb, var(--text) 5%, transparent) 0%,
      color-mix(in srgb, var(--text) 10%, transparent) 40%,
      color-mix(in srgb, var(--text) 5%, transparent) 80%
    );
    background-size: 200% 100%;
    animation: shimmer 1.8s ease-in-out infinite;
  }
  .inline {
    display: inline-block;
    vertical-align: middle;
  }
</style>
