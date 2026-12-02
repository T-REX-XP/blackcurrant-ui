<script lang="ts">
  import { untrack } from 'svelte';

  type Option = { id: string; label: string; description?: string; disabled?: boolean };
  let { name, label, options, value = $bindable([]), help, disabled = false, onchange }: {
    name: string;
    label: string;
    options: Option[];
    value?: string[];
    help?: string;
    disabled?: boolean;
    onchange?: (value: string[]) => void;
  } = $props();
  const id = $props.id();
  const initialValue = untrack(() => new Set(value));

  function select(id: string, checked: boolean) {
    if (checked === value.includes(id)) return;
    value = checked ? [...value, id] : value.filter((item) => item !== id);
    onchange?.(value);
  }
</script>

<fieldset class="multiselect-field" aria-describedby={help ? id + '-help' : undefined} {disabled}>
  <legend>{label}</legend>
  {#if help}<p class="field-help" id={id + '-help'}>{help}</p>{/if}
  <div class="multiselect-options">
    {#each options as option (option.id)}
      <label class="multiselect-option">
        <input type="checkbox" name={name + '.' + option.id} value="1" disabled={option.disabled}
          defaultChecked={initialValue.has(option.id)} bind:checked={() => value.includes(option.id), (checked) => select(option.id, checked)} />
        <span>{option.label}{#if option.description}<small>{option.description}</small>{/if}</span>
      </label>
    {/each}
  </div>
</fieldset>

<style>
  fieldset { margin: 0; padding: 0; border: 0; min-inline-size: 0; }
  legend { margin-block-end: 8px; padding: 0; font-size: .875rem; font-weight: 600; }
  .field-help { margin-block: 0 8px; color: var(--muted); font-size: .875rem; }
  .multiselect-options {
    display: grid; gap: 2px; max-block-size: 300px; padding: 6px; overflow: auto;
    border: 1px solid var(--line); border-radius: var(--bc-control-radius);
  }
  .multiselect-option {
    display: flex; align-items: flex-start; gap: 10px; min-block-size: 44px;
    padding: 10px; border-radius: 6px; cursor: pointer;
  }
  .multiselect-option:has(input:checked) { background: var(--soft); }
  .multiselect-option:has(input:disabled) { opacity: .6; cursor: not-allowed; }
  .multiselect-option input { margin-block-start: 2px; flex: none; accent-color: var(--accent); }
  .multiselect-option input:focus-visible { outline: 2px solid var(--bc-focus); outline-offset: 2px; }
  .multiselect-option small { display: block; color: var(--muted); }
</style>
