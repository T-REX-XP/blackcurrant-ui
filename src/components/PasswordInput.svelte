<script lang="ts">
  import { onMount, tick } from "svelte";
  import type { HTMLInputAttributes } from "svelte/elements";
  type Props = Omit<HTMLInputAttributes, "type" | "value"> & { value?: string; showLabel?: string; hideLabel?: string };
  let { value = $bindable(""), showLabel = "Show password", hideLabel = "Hide password", ...attributes }: Props = $props();
  const generatedId = $props.id();
  let visible = $state(false);
  let input: HTMLInputElement;
  async function toggle() {
    const start = input.selectionStart, end = input.selectionEnd;
    visible = !visible;
    await tick();
    if (input.isConnected && start !== null && end !== null) input.setSelectionRange(start, end);
  }
  onMount(() => {
    const hide = () => { visible = false; };
    const form = input.form;
    form?.addEventListener("submit", hide);
    window.addEventListener("pagehide", hide);
    return () => { form?.removeEventListener("submit", hide); window.removeEventListener("pagehide", hide); };
  });
</script>

<span class="password-control">
  <input {...attributes} id={attributes.id ?? generatedId} type={visible ? "text" : "password"} bind:value bind:this={input} />
  <button type="button" disabled={attributes.disabled} aria-controls={attributes.id ?? generatedId}
    aria-label={visible ? hideLabel : showLabel} title={visible ? hideLabel : showLabel}
    aria-pressed={visible} onpointerdown={event => event.preventDefault()} onclick={toggle}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      {#if visible}<path d="m3 3 18 18M10.6 5.1 12 5c6.5 0 10 7 10 7a20 20 0 0 1-3.2 4M6.2 6.2A22 22 0 0 0 2 12s3.5 7 10 7a12 12 0 0 0 5.8-1.7M10 10a3 3 0 0 0 4 4" />
      {:else}<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />{/if}
    </svg>
  </button>
</span>

<style>
  .password-control{display:block;position:relative;width:100%;min-width:0}
  input{appearance:none;display:block;width:100%;box-sizing:border-box;min-height:var(--touch,44px);border:1px solid var(--input-border,var(--line));border-radius:var(--bc-control-radius);background:var(--input-bg);color:var(--text);font:inherit;font-size:16px;padding-block:12px;padding-inline:14px 52px;margin:0}
  button{position:absolute;inset-block:0;inset-inline-end:0;display:grid;place-items:center;width:48px;min-height:44px;border:0;border-radius:var(--radius-lg,8px);background:transparent;color:var(--muted);margin:0;padding:10px;cursor:pointer}
  button:hover{background:var(--fill-strong);color:var(--accent)}
  input:focus-visible,button:focus-visible{outline:3px solid var(--bc-focus,var(--accent));outline-offset:2px}
  button:disabled{opacity:.5;cursor:default}svg{width:20px;height:20px;pointer-events:none}
  input::-ms-reveal,input::-ms-clear{display:none}
</style>
