<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import './layouts.css';
  type Item = { id: string; label: string; disabled?: boolean };
  let {
    tabs, label, active = $bindable(''), variant = 'primary', icon, panel, onchange,
    previousLabel = 'Scroll tabs backward', nextLabel = 'Scroll tabs forward',
  }: {
    tabs: Item[]; label: string; active?: string;
    variant?: 'primary' | 'secondary';
    icon?: Snippet<[string]>;
    previousLabel?: string;
    nextLabel?: string;
    panel: Snippet<[string]>;
    onchange?: (id: string) => void;
  } = $props();
  const id = $props.id();
  let shell = $state<HTMLDivElement>();
  let list = $state<HTMLDivElement>();
  let overflowing = $state(false);
  let canScrollBack = $state(false);
  let canScrollForward = $state(false);
  const enabled = $derived(tabs.filter(tab => !tab.disabled));
  const selected = $derived(enabled.find(tab => tab.id === active)?.id ?? enabled[0]?.id);

  function syncScroll() {
    if (!shell || !list) return;
    const position = Math.abs(list.scrollLeft);
    overflowing = list.scrollWidth > shell.clientWidth + 1;
    canScrollBack = position > 1;
    canScrollForward = position + list.clientWidth < list.scrollWidth - 1;
  }

  $effect(() => {
    const strip = list;
    const container = shell;
    if (!strip || !container) return;
    void tabs;
    syncScroll();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', syncScroll);
      return () => window.removeEventListener('resize', syncScroll);
    }
    const observer = new ResizeObserver(syncScroll);
    observer.observe(container);
    observer.observe(strip);
    strip.querySelectorAll('button').forEach(button => observer.observe(button));
    return () => observer.disconnect();
  });

  function scrollTabs(direction: -1 | 1) {
    if (!list || !(direction < 0 ? canScrollBack : canScrollForward)) return;
    const rtl = getComputedStyle(list).direction === 'rtl';
    list.scrollLeft += direction * (rtl ? -1 : 1) * Math.max(48, list.clientWidth * 0.8);
  }
  function choose(tab: Item) {
    if (tab.disabled || tab.id === selected) return;
    active = tab.id;
    onchange?.(tab.id);
  }
  async function keyboard(event: KeyboardEvent, tab: Item) {
    if (!list || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const index = enabled.indexOf(tab);
    const rtl = getComputedStyle(list).direction === 'rtl';
    const direction = (event.key === 'ArrowRight') !== rtl ? 1 : -1;
    const next = enabled[event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1
      : (index + direction + enabled.length) % enabled.length];
    if (!next) return;
    choose(next);
    const button = list.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')[enabled.indexOf(next)];
    button?.focus();
    await tick();
    button?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
</script>

{#snippet scrollButton(direction: -1 | 1, caption: string, available: boolean)}
  <button type="button" class="bc-tab-scroll" data-direction={direction < 0 ? 'back' : 'forward'}
    aria-label={caption} title={caption} aria-controls={id + '-list'} aria-disabled={!available}
    onclick={() => scrollTabs(direction)}>
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  </button>
{/snippet}

<div class="bc-tabs-shell" bind:this={shell}>
  {#if overflowing}{@render scrollButton(-1, previousLabel, canScrollBack)}{/if}
  <div class="bc-tabs" data-variant={variant} role="tablist" id={id + '-list'}
    aria-label={label} bind:this={list} onscroll={syncScroll}>
    {#each tabs as tab, index (tab.id)}
      <button type="button" role="tab" id={id + '-tab-' + index} aria-selected={selected === tab.id}
        aria-controls={id + '-panel-' + index} tabindex={selected === tab.id ? 0 : -1} disabled={tab.disabled}
        onclick={() => choose(tab)} onkeydown={(event) => keyboard(event, tab)}>
        {#if icon}<span class="bc-tab-icon" aria-hidden="true">{@render icon(tab.id)}</span>{/if}
        {tab.label}
      </button>
    {/each}
  </div>
  {#if overflowing}{@render scrollButton(1, nextLabel, canScrollForward)}{/if}
</div>
{#each tabs as tab, index (tab.id)}
  <div class="bc-tab-panel" role="tabpanel" id={id + '-panel-' + index} aria-labelledby={id + '-tab-' + index}
    tabindex={selected === tab.id ? 0 : -1} hidden={selected !== tab.id}>
    {@render panel(tab.id)}
  </div>
{/each}
