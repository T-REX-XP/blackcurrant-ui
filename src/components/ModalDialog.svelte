<script lang="ts">
  import { untrack, type Snippet } from "svelte";
  import Dialog from "./Dialog.svelte";
  import Button from "./Button.svelte";
  import TextField from "./TextField.svelte";
  type DialogKind = "alert" | "confirm" | "prompt";

  type Props = {
    open?: boolean;
    kind: DialogKind;
    translate?: (message: string) => string;
    title: string;
    body?: string;
    /** Extra content rendered after the body and before the actions (e.g. a form). */
    children?: Snippet;
    confirmLabel?: string;
    cancelLabel?: string;
    /** Optional leading icon on the confirm button. */
    confirmIcon?: Snippet;
    /** Disables the confirm button (e.g. while a composed form is saving). */
    confirmDisabled?: boolean;
    busy?: boolean;
    /** Overrides the dialog width (CSS length/percent value). */
    width?: string;
    danger?: boolean;
    confirmVariant?: "positive" | "destructive";
    placeholder?: string;
    value?: string;
    inputLabel?: string;
    onconfirm?: (value: string) => void;
    oncancel?: () => void;
  };

  let {
    open = $bindable(false),
    translate = (message) => message,
    kind,
    title,
    body = "",
    children,
    confirmLabel,
    cancelLabel = "Cancel",
    confirmIcon,
    confirmDisabled = false,
    busy = false,
    width,
    danger = false,
    confirmVariant,
    placeholder = "",
    value = "",
    inputLabel = "",
    onconfirm,
    oncancel
  }: Props = $props();

  const dialogId = $props.id();

  let inputValue = $state(untrack(() => value));
  const showCancel = $derived(kind !== "alert");
  const resolvedConfirm = $derived(confirmLabel ?? (kind === "alert" ? "OK" : "Confirm"));
  const focusId = $derived(kind === "prompt" && !(danger && showCancel)
    ? dialogId + "-input"
    : dialogId + (danger && showCancel ? "-cancel" : "-confirm"));

  $effect.pre(() => {
    if (open) inputValue = untrack(() => value);
  });

  function submit() {
    if (busy || confirmDisabled) return;
    if (onconfirm) onconfirm(inputValue);
    else open = false;
  }
</script>

<Dialog
  bind:open
  compact
  {busy}
  width={width ?? "420px"}
  title={translate(title)}
  closeLabel={translate("Dismiss dialog")}
  descriptionId={body ? dialogId + "-body" : undefined}
  initialFocus={"[id='" + focusId + "']"}
  dismissOnBackdrop
  ondismiss={oncancel}
>
  <div class="task-content">
    {#if body}
      <p class="body" id={dialogId + "-body"}>{translate(body)}</p>
    {/if}
    {@render children?.()}
    {#if kind === "prompt"}
      <TextField
        id={dialogId + "-input"}
        label={translate(inputLabel || "Your response")}
        bind:value={inputValue}
        placeholder={translate(placeholder)}
        autocomplete="off"
        onkeydown={(event) => {
          if (event.key === "Enter" && !event.isComposing) {
            event.preventDefault();
            submit();
          }
        }}
      />
    {/if}
  </div>

  {#snippet actions()}
    {#if showCancel}
      <Button id={dialogId + "-cancel"} variant="ghost" label={translate(cancelLabel)} disabled={busy} data-dialog-dismiss />
    {/if}
    <Button
      id={dialogId + "-confirm"}
      variant={confirmVariant ?? (danger ? "danger" : "primary")}
      disabled={busy || confirmDisabled}
      icon={confirmIcon}
      label={translate(resolvedConfirm)}
      onclick={submit}
    />
  {/snippet}
</Dialog>

<style>
  .task-content { display: grid; gap: 12px; min-width: 0; }
  .body { margin: 0; font-size: 14px; line-height: 1.45; color: var(--muted); overflow-wrap: anywhere; }
</style>
