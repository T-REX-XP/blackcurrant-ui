<script lang="ts">
  import RecordImage from './RecordImage.svelte';
  import PresenceBadge from './PresenceBadge.svelte';
  import type { ComponentProps } from 'svelte';
  let { name, src, size = 40, presence, presenceLabel }: {
    name: string; src?: string | null; size?: number;
    presence?: ComponentProps<typeof PresenceBadge>['status'];
    presenceLabel?: string;
  } = $props();
</script>

<span class="bc-avatar">
  <RecordImage {name} {src} {size} alt={name} />
  {#if presence && presenceLabel}<span class="presence"><PresenceBadge status={presence} label={presenceLabel} /></span>{/if}
</span>

<style>
  .bc-avatar { position: relative; display: inline-flex; vertical-align: middle; }
  .bc-avatar :global(.record-image) { border-radius: 50%; }
  .presence { position: absolute; inset-inline-end: -4px; inset-block-end: -2px;
    background: var(--bg-card); border: 2px solid var(--bg-card); border-radius: 50%; }
</style>
