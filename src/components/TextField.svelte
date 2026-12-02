<script lang="ts">
  import GridActionIcon from './GridActionIcon.svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';

  import { validate, type Validator } from './validators.ts';

  type Props = Omit<HTMLInputAttributes, 'value' | 'aria-invalid'> & {
    label: string;
    value?: HTMLInputAttributes['value'];
    help?: string;
    error?: string;
    validators?: readonly Validator[];
  };

  let { label, value = $bindable(''), help, error, validators = [], id, onblur, oninvalid, oninput, 'aria-describedby': describedBy, ...attributes }: Props = $props();
  const generatedId = $props.id();
  const inputId = $derived(id ?? generatedId);
  let input = $state<HTMLInputElement>();
  let touched = $state(false);
  let nativeError = $state<string>();
  const localError = $derived(attributes.disabled ? undefined : validate(String(value ?? ''), validators));
  const displayedError = $derived(error ?? (touched ? localError ?? nativeError : undefined));
  $effect(() => {
    if (input) {
      input.setCustomValidity(localError ?? '');
      if (touched) updateNativeError(input);
    }
  });

  function updateNativeError(field: HTMLInputElement) {
    nativeError = !field.validity.valid && !field.validity.customError ? field.validationMessage : undefined;
  }
  const description = $derived([
    describedBy, help && inputId + '-help', displayedError && inputId + '-error'
  ].filter(Boolean).join(' ') || undefined);
</script>

<div class="field">
  <label for={inputId}>{label}</label>
  <input {...attributes} id={inputId} aria-describedby={description} aria-invalid={displayedError ? true : undefined} bind:this={input} bind:value
    onblur={(event) => { touched = true; updateNativeError(event.currentTarget); onblur?.(event); }}
    oninvalid={(event) => { touched = true; updateNativeError(event.currentTarget); oninvalid?.(event); }}
    oninput={(event) => { updateNativeError(event.currentTarget); oninput?.(event); }} />
  {#if help}<small id={inputId + '-help'}>{help}</small>{/if}
  {#if displayedError}<small class="error" id={inputId + '-error'}><GridActionIcon name="alert" /><span>{displayedError}</span></small>{/if}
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
  .error { display: flex; align-items: flex-start; gap: 6px; color: var(--danger); }
  .error :global(svg) { flex: none; }
</style>
