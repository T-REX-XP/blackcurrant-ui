<script lang="ts">
  import { untrack } from 'svelte';
  import Button from '../src/components/Button.svelte';
  import EmptyState from '../src/components/EmptyState.svelte';
  import NotificationPanel from '../src/components/NotificationPanel.svelte';
  import Toast from '../src/components/Toast.svelte';
  import ToastStack from '../src/components/ToastStack.svelte';
  import type { NotificationItem, ToastMessage } from '../src/components/feedback';

  let { mode = 'inbox', inboxState = 'populated', theme = 'light', startOpen = true }: {
    mode?: 'inbox' | 'toast';
    inboxState?: 'populated' | 'empty' | 'loading' | 'error';
    theme?: 'light' | 'dark';
    startOpen?: boolean;
  } = $props();

  let open = $state(untrack(() => startOpen));
  let errorCleared = $state(false);
  let mark = $state<string[]>([]);
  let toasts = $state<ToastMessage[]>([]);
  const notifications: NotificationItem[] = [
    {
      id: 'release-ready', title: 'Upload processed', detail: 'Classic Notes 2.4',
      createdAt: '2026-10-12T10:00:00Z', dateLabel: 'Oct 12', read: false, tone: 'success',
      action: { href: '#publisher', label: 'Open listing' },
    },
    {
      id: 'review', title: 'Ownership request needs review', detail: 'Calendar Sync',
      reason: 'A publisher requested access to maintain the listing.',
      createdAt: '2026-10-11T11:30:00Z', dateLabel: 'Oct 11', read: false, tone: 'info',
      action: { href: '#publisher', label: 'Review request' },
    },
    {
      id: 'verification', title: 'Publisher verification required', detail: 'Night Reader',
      createdAt: '2026-10-09T14:00:00Z', dateLabel: 'Oct 9', read: true, tone: 'warning',
    },
  ];
  const items = $derived(inboxState === 'populated'
    ? notifications.map(item => ({ ...item, read: item.read || mark.includes(item.id) }))
    : []);
  const messages: ToastMessage[] = [
    { id: 'success', message: 'Classic Notes was published.', variant: 'success' },
    { id: 'error', message: 'The upload failed. Try again.', variant: 'error' },
    { id: 'warning', message: 'Publisher verification expires soon.', variant: 'warning' },
    { id: 'info', message: 'App metadata is being indexed.', variant: 'info' },
  ];

  function markRead(id: string) {
    mark = [...mark, id];
  }
</script>

<section data-theme={theme} aria-label="Publisher workspace">
  {#if mode === 'inbox'}
    <header>
      <h2 id="publisher">Publishing</h2>
      <NotificationPanel
        bind:open {items} pageSize={2} loading={inboxState === 'loading'} error={inboxState === 'error' && !errorCleared ? 'Could not load notifications.' : undefined}
        onretry={() => { errorCleared = true; }}
        onmarkall={() => { mark = notifications.map(item => item.id); }}
        onmarkread={markRead}
        onopenitem={markRead}
      >
        {#snippet empty()}
          <EmptyState title="No notifications yet" body="Status changes for submissions and ownership requests appear here." />
        {/snippet}
      </NotificationPanel>
    </header>
  {:else}
    <div class="examples">
      {#each messages as item (item.id)}<Toast {...item} />{/each}
      <div>
        <Button label="Show publish feedback" onclick={() => { toasts = messages.slice(0, 2); }} />
        <ToastStack items={toasts} ondismiss={(id) => { toasts = toasts.filter(item => item.id !== id); }} />
      </div>
    </div>
  {/if}
</section>

<style>
  section { min-block-size: min(25rem, 75dvh); padding: 16px; background: var(--bg); color: var(--text); }
  header { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  h2 { margin: 0; font-size: var(--type-display); }
  .examples { display: grid; gap: 12px; max-inline-size: 28rem; }
</style>
