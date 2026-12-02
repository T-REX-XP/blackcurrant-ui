<script lang="ts">
  let {
    label,
    value,
    note = "",
  }: { label: string; value: string | number; note?: string } = $props();
</script>

<section class="bc-stat">
  <span>{label}</span><strong>{value}</strong>{#if note}<small>{note}</small
    >{/if}
</section>
