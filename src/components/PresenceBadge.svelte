<script lang="ts">
  import './badges.css';
  let { status, label }: {
    status: 'available' | 'away' | 'busy' | 'offline' | 'unknown';
    label: string;
  } = $props();
  const symbols = {
    available: 'm4 8 3 3 5-6', away: 'M8 3v5l3 2', busy: 'M4 8h8',
    offline: 'm5 5 6 6m0-6-6 6', unknown: 'M8 4a2 2 0 0 1 1 4c-1 .5-1 1-1 2m0 2v1',
  };
</script>

<span class="bc-presence-badge" data-status={status} role="img" aria-label={label} title={label}>
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d={symbols[status]} />
  </svg>
</span>
