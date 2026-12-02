<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  type Props = Omit<HTMLInputAttributes, 'value' | 'aria-invalid'> & {
    label: string;
    value?: HTMLInputAttributes['value'];
    help?: string;
    error?: string;
  };

  let { label, value = $bindable(''), help, error, id, 'aria-describedby': describedBy, ...attributes }: Props = $props();
  const generatedId = $props.id();
  const inputId = $derived(id ?? generatedId);
  const description = $derived([
    describedBy, help && inputId + '-help', error && inputId + '-error'
  ].filter(Boolean).join(' ') || undefined);
</script>

<div class="field">
  <label for={inputId}>{label}</label>
  <input {...attributes} id={inputId} aria-describedby={description} aria-invalid={error ? true : undefined} bind:value />
  {#if help}<small id={inputId + '-help'}>{help}</small>{/if}
  {#if error}<small class="error" id={inputId + '-error'}>{error}</small>{/if}
</div>

<style>
  .field { display: grid; gap: 6px; min-inline-size: 0; }
  label { font-size: .875rem; font-weight: 600; }
  input {
    inline-size: 100%; min-inline-size: 0; min-block-size: var(--bc-control-height);
    padding: 8px 12px; color: var(--text); background: var(--input-bg); font: inherit;
    border: 1px solid var(--input-border, var(--line)); border-radius: var(--bc-control-radius);
  }
  input:focus-visible { outline: 2px solid var(--bc-focus); outline-offset: 2px; }
  input:disabled { opacity: .6; cursor: not-allowed; }
  input[aria-invalid='true'] { border-color: var(--danger); }
  small { color: var(--muted); }
  .error { color: var(--danger); }
</style>
