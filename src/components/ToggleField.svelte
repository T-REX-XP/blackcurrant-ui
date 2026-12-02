<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  type Props = Omit<HTMLInputAttributes, 'type' | 'role' | 'aria-describedby'> & {
    label: string;
    help?: string;
  };
  let { label, help, checked = $bindable(false), value = '1', ...input }: Props = $props();
  const helpId = $props.id();
</script>

<label class="toggle">
  <span>{label}{#if help}<small id={helpId}>{help}</small>{/if}</span>
  <input {...input} type="checkbox" role="switch" {value} bind:checked aria-describedby={help ? helpId : undefined} />
</label>

<style>
  .toggle { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-block-size: var(--touch); }
  small { display: block; color: var(--muted); }
  input {
    appearance: none; flex: none; inline-size: 32px; block-size: 20px; margin: 0; padding: 3px;
    border: 0; border-radius: var(--radius-full); background: var(--muted); cursor: pointer;
  }
  input::before {
    content: ''; display: block; inline-size: 14px; block-size: 14px; border-radius: 50%; background: var(--bg-card);
  }
  input:checked { background: var(--accent); }
  input:checked::before { margin-inline-start: auto; }
  input:focus-visible { outline: 2px solid var(--bc-focus); outline-offset: 2px; }
  input:disabled { opacity: .5; cursor: default; }
</style>
