<script lang="ts">
  import { onDestroy, type Snippet } from "svelte";
  import Button from "./Button.svelte";
  import "./dialog.css";
  import "./dialog.js";

  let {
    open = $bindable(false),
    title,
    closeLabel,
    descriptionId,
    compact = false,
    busy = false,
    width,
    initialFocus,
    dismissOnBackdrop = false,
    onclose,
    ondismiss,
    children,
    actions,
  }: {
    open?: boolean;
    title: string;
    closeLabel: string;
    descriptionId?: string;
    compact?: boolean;
    busy?: boolean;
    width?: string;
    initialFocus?: string;
    dismissOnBackdrop?: boolean;
    onclose?: () => void;
    /** Called only when the user dismisses the modal. */
    ondismiss?: () => void;
    children: Snippet;
    actions: Snippet;
  } = $props();

  const titleId = $props.id();
  let dialog = $state<HTMLDialogElement>();
  let pressedBackdrop = false;
  onDestroy(() => { if (dialog?.open) dialog.close(); });
  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      if (initialFocus) dialog.querySelector<HTMLElement>(initialFocus)?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  });
</script>

<dialog
  class="portal-dialog"
  bind:this={dialog}
  aria-labelledby={titleId}
  aria-describedby={descriptionId}
  aria-busy={busy || undefined}
  data-size={compact ? "compact" : undefined}
  style:--dialog-width={width}
  onpointerdown={(event) => { pressedBackdrop = event.target === dialog; }}
  onclick={(event) => {
    if (dismissOnBackdrop && pressedBackdrop && event.target === dialog && !busy) dialog?.close();
    pressedBackdrop = false;
  }}
  onclose={() => {
    if (dialog?.open) return;
    const dismissed = open;
    open = false;
    if (dismissed) ondismiss?.();
    onclose?.();
  }}
>
  <header class="portal-dialog-head">
    <h2 id={titleId}>{title}</h2>
    <Button variant="ghost" aria-label={closeLabel} disabled={busy} data-dialog-dismiss>
      <span class="portal-dialog-close-icon" aria-hidden="true"></span>
    </Button>
  </header>
  <div class="portal-dialog-content">{@render children()}</div>
  <footer class="portal-dialog-footer">{@render actions()}</footer>
</dialog>
