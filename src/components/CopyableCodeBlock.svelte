<script lang="ts">
  import { onDestroy } from 'svelte';
  import Button from './Button.svelte';
  import GridActionIcon from './GridActionIcon.svelte';

  let { code, label = '', maxHeight = 260, inlineField = false, translate = (text: string) => text, oncopy }: {
    code: string;
    label?: string;
    maxHeight?: number;
    inlineField?: boolean;
    translate?: (text: string) => string;
    oncopy?: () => void;
  } = $props();

  const fieldId = $props.id();
  let busy = $state(false);
  let status = $state<'idle' | 'copied' | 'failed'>('idle');
  let reset: ReturnType<typeof setTimeout>;
  const lifetime = new AbortController();
  onDestroy(() => {
    lifetime.abort();
    clearTimeout(reset);
  });

  async function copy() {
    if (busy) return;
    clearTimeout(reset);
    busy = true;
    status = 'idle';
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      if (!lifetime.signal.aborted) status = 'failed';
      return;
    } finally {
      if (!lifetime.signal.aborted) busy = false;
    }
    if (lifetime.signal.aborted) return;
    status = 'copied';
    reset = setTimeout(() => { status = 'idle'; }, 2000);
    oncopy?.();
  }
</script>

<div class="block">
  {#if inlineField}
    <label for={fieldId}>{label}</label>
    <div class="field-row">
      <input id={fieldId} type="text" value={code} readonly spellcheck={false} autocomplete="off" dir="ltr" />
      <Button label={translate(status === 'copied' ? 'Copied' : 'Copy')} iconOnly disabled={busy} onclick={copy}>
        {#snippet icon()}<GridActionIcon name={status === 'copied' ? 'check' : 'copy'} />{/snippet}
      </Button>
    </div>
    <span class="sr-only" role="status">{status === 'copied' ? translate('Copied') : ''}</span>
  {:else}
    <div class="toolbar">
      {#if label}<span>{label}</span>{/if}
      <Button label={translate(status === 'copied' ? 'Copied' : 'Copy')} size="sm" disabled={busy} onclick={copy} />
    </div>
    <pre aria-label={label || translate('Code')} style:max-block-size={maxHeight + 'px'}><code>{code}</code></pre>
  {/if}
  {#if status === 'failed'}<p role="status">{translate('Copy failed. Select and copy the code manually.')}</p>{/if}
</div>

<style>
  .block { display: grid; gap: 8px; min-inline-size: 0; }
  label { font-size: .8125rem; }
  .field-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: stretch; gap: 8px; }
  .field-row input { min-inline-size: 0; min-block-size: var(--touch); font: .8125rem/1.5 var(--font-mono); }
  .toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; color: var(--muted); }
  pre { margin: 0; padding: 12px; overflow: auto; border-radius: var(--radius); background: var(--fill); color: var(--text); font: .8125rem/1.5 var(--font-mono); }
  p { margin: 0; color: var(--warning); }
</style>
