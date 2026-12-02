<script lang="ts">
  let { label, tone = 'neutral' }: {
    label: string;
    tone?: 'neutral' | 'success' | 'warning' | 'danger';
  } = $props();
</script>

<span class="badge" data-tone={tone}>{label}</span>

<style>
  .badge { display: inline-flex; align-items: center; padding: 4px 10px; border-radius: var(--radius-full); font-size: .75rem; font-weight: 600; color: var(--text); background: var(--fill); }
  .badge[data-tone='success'] { color: var(--ok); background: var(--ok-muted); }
  .badge[data-tone='warning'] { color: var(--warning); background: var(--warning-muted); }
  .badge[data-tone='danger'] { color: var(--danger); background: var(--danger-muted); }
</style>
