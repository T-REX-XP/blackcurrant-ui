<script lang="ts">
  import type { Snippet } from "svelte";
  import Button from "./Button.svelte";
  let { href, translate = (text: string) => text, children }: { href: string; translate?: (text: string) => string; children?: Snippet } = $props();
  let menu = $state<HTMLDetailsElement>(), trigger = $state<HTMLElement>();
  function close(restore = false) { if (menu?.open) { menu.open = false; if (restore) trigger?.focus(); } }
</script>
<svelte:document onpointerdown={(event) => { if (menu && !menu.contains(event.target as Node)) close(); }} onkeydown={(event) => { if (event.key === "Escape" && menu?.open) { event.preventDefault(); close(true); } }} />
<div class="bc-sign-in-control">
  <Button href={href} variant="primary">{translate("Sign in")}</Button>
  {#if children}<details class="account-menu bc-appearance-menu" bind:this={menu} onfocusout={(event) => { if (event.relatedTarget && menu && !menu.contains(event.relatedTarget as Node)) close(); }}>
    <summary bind:this={trigger} class="bc-button" aria-label={translate("Appearance")} title={translate("Appearance")}><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18Z" /></svg></summary>
    <div class="account-dropdown">{@render children()}</div>
  </details>{/if}
</div>
