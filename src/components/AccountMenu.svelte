<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    identity,
    role,
    translate = (source: string) => source,
    accountHref,
    dashboardHref,
    onlogout,
    children,
  }: {
    identity: string;
    role?: string;
    translate?: (source: string) => string;
    accountHref: string;
    dashboardHref?: string;
    onlogout?: () => void;
    children?: Snippet;
  } = $props();
  let menu: HTMLDetailsElement, trigger: HTMLElement;
  function close(restore = false) {
    if (menu?.open) {
      menu.open = false;
      if (restore) trigger?.focus();
    }
  }
</script>

{#snippet icon(name: string)}
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
    {#if name === "shield"}<path
        d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6zm-5 9 3 3 6-6"
      />
    {:else if name === "dashboard"}<rect
        x="3"
        y="3"
        width="7"
        height="7"
        rx="1"
      /><rect x="14" y="3" width="7" height="7" rx="1" /><rect
        x="3"
        y="14"
        width="7"
        height="7"
        rx="1"
      /><rect x="14" y="14" width="7" height="7" rx="1" />
    {:else if name === "logout"}<path d="M9 4H4v16h5m5-13 5 5-5 5M9 12h10" />
    {:else}<path d="m6 9 6 6 6-6" />{/if}
  </svg>
{/snippet}
<svelte:document
  onpointerdown={(e) => {
    if (menu && !menu.contains(e.target as Node)) close();
  }}
  onkeydown={(e) => {
    if (e.key === "Escape" && menu?.open) {
      e.preventDefault();
      close(true);
    }
  }}
/>
<details
  class="account-menu"
  bind:this={menu}
  onfocusout={(e) => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget as Node)) close();
  }}
>
  <summary bind:this={trigger} title={translate("Account menu")} aria-label={translate("Account menu")}
    ><span class="avatar" aria-hidden="true"
      >{(identity || "U").slice(0, 1).toUpperCase()}</span
    ><span class="account-trigger-label">{translate("Account")}</span><span
      class="nav-chevron"
      aria-hidden="true">{@render icon("chevron")}</span
    ></summary
  >
  <div
    class="account-dropdown"
    onclick={(e) => {
      if ((e.target as Element).closest("a,button")) close();
    }}
    role="presentation"
  >
    <div class="account-menu-heading">
      <strong>{identity}</strong><small>{role || translate("Personal account")}</small>
    </div>
    <a class="nav-link" href={accountHref}>{@render icon("shield")}{translate("My account")}</a
    >
    {#if dashboardHref}<a class="nav-link" href={dashboardHref}
        >{@render icon("dashboard")}{translate("Dashboard")}</a
      >{/if}
    {#if children}{@render children()}{/if}
    <div class="account-signout">
      <button type="button" class="quiet" onclick={onlogout}
        >{@render icon("logout")}{translate("Sign out")}</button
      >
    </div>
  </div>
</details>
