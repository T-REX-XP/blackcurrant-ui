<script lang="ts">
  import { untrack } from 'svelte';
  import Button from '../src/components/Button.svelte';
  import ModalDialog from '../src/components/ModalDialog.svelte';

  let { kind = 'confirm', theme = 'light', startOpen = true }: {
    kind?: 'alert' | 'confirm' | 'prompt';
    theme?: 'light' | 'dark';
    startOpen?: boolean;
  } = $props();

  let open = $state(untrack(() => startOpen));
  let result = $state('');
  const settings = {
    confirm: {
      trigger: 'Remove listing', title: 'Remove Classic Notes?',
      body: 'The listing will be hidden from App World. You can restore it from the publisher workspace.',
      confirmLabel: 'Remove listing',
    },
    alert: {
      trigger: 'View upload result', title: 'Upload received',
      body: 'App World will notify you when the package finishes processing.',
      confirmLabel: 'OK',
    },
    prompt: {
      trigger: 'Rename listing', title: 'Rename listing',
      body: 'Enter the name customers will see in App World.',
      confirmLabel: 'Save name',
    },
  };
  const labels = $derived(settings[kind]);
</script>

<section data-theme={theme} style:--ink="var(--text)" aria-label="Listing actions">
  <Button label={labels.trigger} onclick={() => { result = ''; open = true; }} />
  <ModalDialog bind:open {kind} title={labels.title} body={labels.body}
    confirmLabel={labels.confirmLabel} danger={kind === 'confirm'}
    value="Classic Notes" inputLabel="Listing name"
    oncancel={() => { result = 'Dismissed.'; }}
    onconfirm={(value) => {
      result = kind === 'prompt' ? 'Saved name: ' + value : kind === 'alert' ? 'Acknowledged.' : 'Listing removed.';
      open = false;
    }}
  />
  {#if result}<p role="status">{result}</p>{/if}
</section>

<style>
  section { min-block-size: 15rem; padding: 18px; color: var(--text); background: var(--bg); }
</style>
