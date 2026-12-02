<script lang="ts">
  import Button from '../src/components/Button.svelte';
  let { filtered, onaction }: { filtered: boolean; onaction: () => void } = $props();
</script>

<section class="placeholder">
  {#if filtered}
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" fill="none" aria-hidden="true" focusable="false" data-placeholder-art="true">
<path d="M74 39H178Q192 39 192 53V140Q192 154 178 154H74Q60 154 60 140V53Q60 39 74 39Z" fill="var(--placeholder-surface, currentColor)" stroke="var(--placeholder-ink, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M82 62H150M82 80H128M82 127H140" fill="none" stroke="var(--placeholder-soft, currentColor)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M148 99a42 42 0 1 0 84 0a42 42 0 1 0 -84 0" fill="var(--placeholder-soft, currentColor)" stroke="var(--placeholder-accent, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M163 99a27 27 0 1 0 54 0a27 27 0 1 0 -54 0" fill="var(--placeholder-surface, currentColor)" stroke="var(--placeholder-accent, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M220 129l38 38q7 7 0 14-7 7-14 0l-38-38" fill="var(--placeholder-surface, currentColor)" stroke="var(--placeholder-ink, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M177 98h26" fill="none" stroke="var(--placeholder-accent, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M49 176a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" fill="var(--placeholder-accent, currentColor)" stroke="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
  {:else}
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" fill="none" aria-hidden="true" focusable="false" data-placeholder-art="true">
<path d="M62 103l94-43 94 43v65H62Z" fill="var(--placeholder-surface, currentColor)" stroke="var(--placeholder-ink, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M62 103l94 43 94-43M156 146v22" fill="none" stroke="var(--placeholder-accent, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M62 103l-23-29 93-42 24 28 24-28 94 42-24 29" fill="var(--placeholder-soft, currentColor)" stroke="var(--placeholder-ink, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M156 95V26M136 47l20-21 20 21" fill="none" stroke="var(--placeholder-accent, currentColor)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M84 153l24 11" fill="none" stroke="var(--placeholder-accent, currentColor)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
  {/if}
  <h3>{filtered ? 'No releases match' : 'No releases yet'}</h3>
  <p>{filtered ? 'Clear the search to see all releases.' : 'Register an application to start managing its releases.'}</p>
  <Button label={filtered ? 'Clear search' : 'Register application'} onclick={onaction} />
</section>

<style>
  .placeholder { display: grid; justify-items: center; gap: 10px; text-align: center; padding: 28px 16px; }
  svg { inline-size: min(220px, 100%); --placeholder-ink: var(--muted); --placeholder-accent: var(--accent);
    --placeholder-soft: var(--soft); --placeholder-surface: var(--bg-card); }
  h3, p { margin: 0; }
  p { color: var(--muted); }
</style>
