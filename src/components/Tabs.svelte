<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import './layouts.css';
  type Item = { id: string; label: string; disabled?: boolean };
  let { tabs, label, active = $bindable(''), variant = 'primary', icon, panel, onchange }: {
    tabs: Item[]; label: string; active?: string;
    variant?: 'primary' | 'secondary';
    icon?: Snippet<[string]>;
    panel: Snippet<[string]>;
    onchange?: (id: string) => void;
  } = $props();
  const id = $props.id();
  let list: HTMLDivElement;
  const enabled = $derived(tabs.filter(tab => !tab.disabled));
  const selected = $derived(enabled.find(tab => tab.id === active)?.id ?? enabled[0]?.id);
  function choose(tab: Item) {
    if (tab.disabled || tab.id === selected) return;
    active = tab.id;
    onchange?.(tab.id);
  }
  async function keyboard(event: KeyboardEvent, tab: Item) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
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

<div class="bc-tabs" data-variant={variant} role="tablist" aria-label={label} bind:this={list}>
  {#each tabs as tab, index (tab.id)}
    <button type="button" role="tab" id={id + '-tab-' + index} aria-selected={selected === tab.id}
      aria-controls={id + '-panel-' + index} tabindex={selected === tab.id ? 0 : -1} disabled={tab.disabled}
      onclick={() => choose(tab)} onkeydown={(event) => keyboard(event, tab)}>
      {#if icon}<span class="bc-tab-icon" aria-hidden="true">{@render icon(tab.id)}</span>{/if}
      {tab.label}
    </button>
  {/each}
</div>
{#each tabs as tab, index (tab.id)}
  <div class="bc-tab-panel" role="tabpanel" id={id + '-panel-' + index} aria-labelledby={id + '-tab-' + index}
    tabindex={selected === tab.id ? 0 : -1} hidden={selected !== tab.id}>
    {@render panel(tab.id)}
  </div>
{/each}
