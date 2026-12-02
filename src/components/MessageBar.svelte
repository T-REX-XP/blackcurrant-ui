<script lang="ts">
  import type { Snippet } from 'svelte';
  import Button from './Button.svelte';
  import GridActionIcon from './GridActionIcon.svelte';
  import type { ToastVariant } from './feedback.ts';
  let { title, message, intent = 'info', actions, dismissLabel = 'Dismiss message', ondismiss }: {
    title?: string; message: string; intent?: ToastVariant; actions?: Snippet;
    dismissLabel?: string; ondismiss?: () => void;
  } = $props();
</script>

<div class="message-bar" data-intent={intent}>
  <span class="symbol"><GridActionIcon name={intent === 'success' ? 'check' : intent === 'info' ? 'info' : 'alert'} size={20} /></span>
  <div class="message" role={intent === 'error' ? 'alert' : 'status'}>
    {#if title}<strong>{title}</strong>{/if}
    <span>{message}</span>
  </div>
  {#if ondismiss}<Button label={dismissLabel} iconOnly variant="ghost" onclick={ondismiss}>
    {#snippet icon()}<GridActionIcon name="close" />{/snippet}
  </Button>{/if}
  {#if actions}<div class="actions">{@render actions()}</div>{/if}
</div>

<style>
  .message-bar { --intent: var(--accent); display: grid; grid-template-columns: auto minmax(0,1fr) auto; gap: 8px 10px;
    align-items: center; padding: 8px 12px; border: 1px solid var(--line); border-inline-start: 3px solid var(--intent);
    border-radius: var(--bc-control-radius); background: var(--bg-card); color: var(--text); }
  .message-bar[data-intent='success'] { --intent: var(--ok); }
  .message-bar[data-intent='warning'] { --intent: var(--warning); }
  .message-bar[data-intent='error'] { --intent: var(--danger); }
  .symbol { color: var(--intent); align-self: start; padding-block-start: 4px; }
  .message { display: grid; gap: 2px; overflow-wrap: anywhere; }
  .actions { grid-column: 2 / -1; display: flex; flex-wrap: wrap; gap: 8px; }
</style>
