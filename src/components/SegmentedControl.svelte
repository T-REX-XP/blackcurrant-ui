<script lang="ts">
  let { label, options, value, disabled = false, onchange }: { label: string; options: { value: string; label: string }[]; value: string; disabled?: boolean; onchange: (value: string) => void } = $props();
</script>
<div class="bc-segmented-control" role="group" aria-label={label}>
  {#each options as option}<button type="button" aria-pressed={value === option.value} {disabled} onclick={() => onchange(option.value)}>{option.label}</button>{/each}
</div>
