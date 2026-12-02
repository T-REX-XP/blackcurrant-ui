<script lang="ts">
  import Button from './Button.svelte';
  import type { ToastMessage } from './feedback.ts';

  type Props = ToastMessage & {
    dismissLabel?: string;
    ondismiss?: (id: string) => void;
  };
  let { id, message, title, action, progress, variant = "info", dismissing = false, dismissLabel = "Dismiss", ondismiss }: Props = $props();
</script>

<div class="toast {variant}" class:dismissing>
  <span class="icon" aria-hidden="true">
    {#if variant === "success"}
      <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd"/></svg>
    {:else if variant === "error"}
      <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clip-rule="evenodd"/></svg>
    {:else if variant === "warning"}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v5m0 3h.01M10 4 3 17a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3L14 4a2.3 2.3 0 0 0-4 0Z"/></svg>
    {:else}
      <svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clip-rule="evenodd"/></svg>
    {/if}
  </span>
  <div class="msg">
    <div role={variant === "error" ? "alert" : "status"}>
      {#if title}<strong>{title}</strong>{/if}
      <span>{message}</span>
    </div>
    {#if progress}<progress aria-label={progress.label} value={progress.value} max="100"></progress>{/if}
    {#if action}<Button label={action.label} size="sm" onclick={action.onaction} />{/if}
  </div>
  {#if ondismiss}<Button variant="ghost" size="sm" aria-label={dismissLabel} title={dismissLabel} onclick={() => ondismiss?.(id)}>
    <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"/></svg>
  </Button>{/if}
</div>

<style>
  .toast {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 12px 16px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--line);
    box-shadow: var(--shadow-lg);
    min-inline-size: min(280px, 100%);
    max-inline-size: 420px;
    animation: toast-in var(--duration-normal) var(--ease-out) forwards;
    font-size: var(--type-body);
    line-height: 1.4;
  }
  .toast.dismissing {
    animation: toast-out var(--duration-fast) ease-in forwards;
  }
  .success { border-color: var(--ok); }
  .success .icon { color: var(--ok); }
  .error { border-color: var(--danger); }
  .error .icon { color: var(--danger); }
  .warning { border-color: var(--warning); }
  .warning .icon { color: var(--warning); }
  .info { border-color: var(--accent); }
  .info .icon { color: var(--accent); }
  .icon {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
  }
  .icon svg { width: 100%; height: 100%; }
  .msg strong { display: block; margin-block-end: 4px; }
  .msg progress { display: block; inline-size: 100%; accent-color: var(--accent); margin-block-start: 8px; }
  .msg :global(.bc-button) { margin-block-start: 8px; }
  .msg { flex: 1; min-width: 0; color: var(--text); overflow-wrap: anywhere; }
  @keyframes toast-in {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes toast-out {
    to { opacity: 0; transform: translateY(8px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .toast { animation-duration: 1ms; }
  }
</style>
