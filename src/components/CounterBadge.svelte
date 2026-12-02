<script lang="ts">
  import './badges.css';
  let { count, max = 99, showZero = false, label, tone = 'accent' }: {
    count: number;
    max?: number;
    showZero?: boolean;
    label?: string;
    tone?: 'accent' | 'neutral' | 'danger';
  } = $props();
  const total = $derived(Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0);
  const limit = $derived(Number.isFinite(max) ? Math.max(1, Math.floor(max)) : 99);
</script>

{#if total || showZero}
  <span class="bc-counter-badge" data-tone={tone} role={label ? 'img' : undefined}
    aria-label={label} aria-hidden={!label || undefined}>{total > limit ? limit + '+' : total}</span>
{/if}
