<script lang="ts">
  import './states.css';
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
  class="bc-skeleton"
  data-inline={inline || undefined}
  style:width={circle ? height : width}
  style:height
  style:border-radius={r}
  aria-hidden="true"
></span>
