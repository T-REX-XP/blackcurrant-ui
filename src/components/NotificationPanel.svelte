<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import CounterBadge from './CounterBadge.svelte';
  import Button from './Button.svelte';
  import GridActionIcon from './GridActionIcon.svelte';
  import EmptyState from './EmptyState.svelte';
  import SegmentedControl from './SegmentedControl.svelte';
  import Skeleton from './Skeleton.svelte';
  import type { NotificationItem } from './feedback.ts';

  let {
    items,
    unreadCount,
    open = $bindable(false),
    loading = false,
    saving = false,
    error,
    pageSize = 5,
    hasMore = false,
    onloadmore,
    viewAllHref,
    translate = (text) => text,
    triggerLabel,
    onmarkread,
    onmarkall,
    onretry,
    onopenitem,
    empty,
  }: {
    items: NotificationItem[];
    unreadCount?: number;
    open?: boolean;
    loading?: boolean;
    saving?: boolean;
    error?: string;
    pageSize?: number;
    hasMore?: boolean;
    onloadmore?: () => void | Promise<void>;
    viewAllHref?: string;
    translate?: (text: string) => string;
    triggerLabel?: string;
    onmarkread?: (id: string) => void;
    onmarkall?: () => void;
    onretry?: () => void;
    onopenitem?: (id: string) => void;
    empty?: Snippet;
  } = $props();

  const bellPath = 'M6 9a6 6 0 0 1 12 0v4l2 3H4l2-3V9m4 10a2 2 0 0 0 4 0';
  const noticePaths = {
    info: 'M4 5h16v14H4zM8 9h8M8 13h5',
    success: 'm5 12 4 4L19 6',
    warning: 'M12 8v5m0 3h.01M10 4 3 17a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3L14 4a2.3 2.3 0 0 0-4 0Z',
    error: 'M12 8v5m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  };
  const id = $props.id();
  const count = $derived(unreadCount ?? items.filter(item => !item.read).length);
  const step = $derived(Math.max(1, Math.floor(pageSize) || 5));
  let filter = $state('all');
  let extra = $state(0);
  let loadingMore = $state(false);
  let moreError = $state(false);
  const filtered = $derived(filter === 'unread' ? items.filter(item => !item.read) : items);
  const visible = $derived(filtered.slice(0, step + extra));
  const canShowMore = $derived(filtered.length > visible.length || Boolean(hasMore && onloadmore));
  let anchor = $state<HTMLDivElement>();
  let trigger = $state<HTMLButtonElement>();
  let panel = $state<HTMLElement>();

  function close(restoreFocus: boolean) {
    open = false;
    filter = 'all';
    extra = 0;
    moreError = false;
    if (restoreFocus) trigger?.focus();
  }

  async function toggle(event: MouseEvent) {
    if (open) { close(true); return; }
    open = true;
    await tick();
    if (event.detail === 0) panel?.querySelector<HTMLElement>('button:not(:disabled), a[href], h2')?.focus();
  }

  function markRead(action: () => void) {
    panel?.querySelector<HTMLElement>('h2')?.focus();
    action();
  }

  function changeFilter(value: string) {
    filter = value;
    extra = 0;
    moreError = false;
  }

  async function showMore() {
    const previousCount = visible.length;
    if (filtered.length > visible.length) {
      extra += step;
      await tick();
      panel?.querySelectorAll('li')[previousCount]?.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (!hasMore || !onloadmore || loadingMore || loading) return;
    loadingMore = true;
    moreError = false;
    try {
      await onloadmore();
      extra += step;
      await tick();
      panel?.querySelectorAll('li')[previousCount]?.scrollIntoView({ block: 'nearest' });
    } catch {
      moreError = true;
    } finally {
      loadingMore = false;
    }
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (open && event.key === 'Escape' && event.target instanceof Node && anchor?.contains(event.target)) {
      event.preventDefault();
      close(true);
    }
  }}
  onpointerdown={(event) => {
    if (open && event.target instanceof Node && !anchor?.contains(event.target)) close(false);
  }}
/>

<div class="anchor" bind:this={anchor}>
  <button
    type="button"
    class="bc-button bell"
    data-variant="ghost"
    bind:this={trigger}
    aria-label={triggerLabel ?? translate('Notifications')}
    aria-expanded={open}
    aria-controls={open ? id : undefined}
    onclick={toggle}
  >
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={bellPath} /></svg>
    {#if count > 0}
      <span class="counter"><CounterBadge {count} /></span>
    {/if}
  </button>
  {#if open}
    <section class="panel" {id} aria-label={translate('Notifications')} bind:this={panel}>
      <header>
        <h2 tabindex="-1">{translate('Notifications')}</h2>
        {#if count > 0 && onmarkall}
          <Button variant="ghost" size="sm" iconOnly label={translate('Mark all as read')} disabled={saving}
            onclick={() => markRead(() => onmarkall?.())}>
            {#snippet icon()}<GridActionIcon name="checkAll" />{/snippet}
          </Button>
        {/if}
      </header>
      {#if items.length || count}
        <div class="filters"><SegmentedControl label={translate('Filter notifications')} value={filter}
          options={[{ value: 'all', label: translate('All') }, { value: 'unread', label: `${translate('Unread')} (${count})` }]}
          onchange={changeFilter} /></div>
      {/if}
      {#if error}
        <div class="notice">
          <p role="alert">{error}</p>
          {#if onretry}<Button variant="ghost" label={translate('Retry')} onclick={onretry} />{/if}
        </div>
      {:else if items.length === 0 && loading}
        <div class="notice" role="status" aria-label={translate('Loading notifications…')}>
          {#each [0, 1, 2] as index (index)}
            <div class="loading-item">
              <Skeleton height="22px" circle />
              <div class="item-content"><Skeleton width="72%" height="14px" /><Skeleton width="52%" height="12px" /></div>
              <Skeleton width="36px" height="12px" />
            </div>
          {/each}
        </div>
      {:else if filtered.length === 0}
        {#if items.length === 0 && empty}{@render empty()}{:else}
          <div class="notice"><EmptyState title={translate(filter === 'unread' ? 'No unread notifications' : 'No notifications yet')}
            body={translate(filter === 'unread' ? 'You are all caught up.' : 'New updates will appear here.')} /></div>
        {/if}
      {/if}
      {#if visible.length}
        <ul aria-busy={loading || loadingMore}>
          {#each visible as item (item.id)}
            {@const tone = item.tone ?? 'info'}
            <li class:unread={!item.read}>
              <svg class={tone} viewBox="0 0 24 24" aria-hidden="true"><path d={noticePaths[tone]} /></svg>
              <div class="item-content">
                <strong>{item.title}</strong>
                {#if item.detail}<span>{item.detail}</span>{/if}
                {#if item.reason}<p>{item.reason}</p>{/if}
              </div>
              <div class="item-meta">
                <time datetime={item.createdAt}>{item.dateLabel}</time>
                {#if item.action || (!item.read && onmarkread)}
                  <div class="actions">
                    {#if item.action}
                      <Button href={item.action.href} variant="ghost" size="sm" iconOnly label={item.action.label}
                        onclick={() => { onopenitem?.(item.id); close(false); }}>
                        {#snippet icon()}<GridActionIcon name="open" />{/snippet}
                      </Button>
                    {/if}
                    {#if !item.read && onmarkread}
                      <Button variant="ghost" size="sm" iconOnly label={translate('Mark as read')} disabled={saving}
                        onclick={() => markRead(() => onmarkread?.(item.id))}>
                        {#snippet icon()}<GridActionIcon name="check" />{/snippet}
                      </Button>
                    {/if}
                  </div>
                {/if}
              </div>
            </li>
          {/each}
        </ul>
      {/if}
      {#if moreError}<div class="notice"><p role="alert">{translate('Could not load more notifications.')}</p></div>{/if}
      {#if canShowMore || viewAllHref}
        <footer>
          {#if canShowMore}<Button variant="ghost" label={translate(loadingMore ? 'Loading…' : 'See more')} disabled={loading || loadingMore} onclick={showMore} />{/if}
          {#if viewAllHref}<Button href={viewAllHref} variant="ghost" label={translate('View all')} />{/if}
        </footer>
      {/if}
    </section>
  {/if}
</div>

<style>
  .loading-item { display: grid; grid-template-columns: 22px minmax(0, 1fr) 36px; gap: 10px; align-items: start; padding-block: 10px; }
  .anchor { position: relative; }
  .bell { position: relative; min-inline-size: var(--touch); }
  svg {
    inline-size: 22px;
    block-size: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .counter {
    position: absolute;
    inset-block-start: -2px;
    inset-inline-end: -2px;
    border: 2px solid var(--bg-card);
    border-radius: var(--radius-full);
  }
  .panel {
    position: absolute;
    inset-block-start: calc(100% + 8px);
    inset-inline-end: 0;
    z-index: var(--bc-layer-popover, 10);
    inline-size: min(23rem, calc(100vw - 32px));
    max-block-size: min(70dvh, 38rem);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    color: var(--text);
    background: var(--bc-surface-raised, var(--bg-card));
    box-shadow: var(--shadow-lg);
  }
  header, .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
  header { justify-content: space-between; padding: 12px 16px; border-block-end: 1px solid var(--bc-border); }
  .filters { padding: 8px 16px; border-block-end: 1px solid var(--bc-border); }
  h2 { margin: 0; font-size: 16px; font-weight: 650; outline: none; }
  .notice { display: grid; gap: 8px; padding: 12px; }
  .notice p { margin: 0; color: var(--danger); }
  ul { list-style: none; margin: 0; padding: 0; overflow: auto; min-block-size: 0; }
  li { display: grid; grid-template-columns: 20px minmax(0, 1fr) auto; gap: 10px; padding: 12px 16px; border-block-end: 1px solid var(--bc-border); }
  li:last-child { border-block-end: 0; }
  li svg { inline-size: 18px; block-size: 18px; }
  .unread { background: var(--bc-surface-subtle, var(--fill)); }
  .unread { box-shadow: inset 3px 0 var(--bc-action); }
  .unread strong { font-weight: 650; }
  .info { color: var(--accent); }
  .success { color: var(--ok); }
  .warning { color: var(--warning); }
  .error { color: var(--danger); }
  .item-content { display: grid; gap: 4px; overflow-wrap: anywhere; font-size: 13px; }
  .item-meta { display: grid; align-content: start; justify-items: end; gap: 4px; }
  .item-meta .actions { justify-content: flex-end; gap: 2px; }
  .item-content p, .item-content span, time { margin: 0; color: var(--muted); }
  time { font-size: 11px; font-variant-numeric: tabular-nums; white-space: nowrap; }
  footer { display: flex; flex: none; justify-content: center; border-block-start: 1px solid var(--bc-border); padding: 6px 12px; }
  @media (max-width: 390px) {
    li { grid-template-columns: 24px minmax(0, 1fr); }
    .item-meta { grid-column: 2; display: flex; align-items: center; justify-content: space-between; }
  }
</style>
