<script lang="ts">
  import AuthPanel from "../src/components/AuthPanel.svelte";
  import BrandLockup from "../src/components/BrandLockup.svelte";
  import IdentityMark from "../src/components/IdentityMark.svelte";
  import IdentitySignIn from "../src/components/IdentitySignIn.svelte";
  import SignInForm from "../src/components/SignInForm.svelte";

  let { variant = "form", dark = false }: {
    variant?: "form" | "busy" | "error" | "identity";
    dark?: boolean;
  } = $props();

  let submitted = $state(false);
</script>

<div class="sign-in-page" data-theme={dark ? "dark" : "light"}>
  <AuthPanel title="Sign in" lead={variant === "identity"
    ? "Use your BlackCurrant ID to access App World."
    : "Enter your BlackCurrant ID email and password."}>
    {#snippet brand()}
      <BrandLockup title="BlackCurrant ID" subtitle={variant === "identity" ? "BlackCurrant App World" : "by BlackCurrant"} beta>
        {#snippet icon()}<IdentityMark />{/snippet}
      </BrandLockup>
    {/snippet}
    {#if variant === "identity"}
      <IdentitySignIn href="#identity-provider" />
      <p id="identity-provider">The app supplies its identity provider sign-in URL.</p>
    {:else}
      <SignInForm busy={variant === "busy"}
        error={variant === "error" ? "We couldn’t verify those credentials. Check them and try again." : ""}
        onsubmit={() => { submitted = true; }} />
      {#if submitted}<p role="status">Sign-in form submitted.</p>{/if}
    {/if}
    {#snippet footer()}
      <nav aria-label="Project information">
        <a href="#our-mission">Our mission</a>
        <a href="#disclaimer">Disclaimer</a>
      </nav>
    {/snippet}
  </AuthPanel>
</div>

<style>
  .sign-in-page { box-sizing: border-box; padding: 24px 12px; background: var(--bg); color: var(--text); }
  nav { display: flex; flex-wrap: wrap; gap: 8px 16px; }
  a { color: var(--accent); }
  p { color: var(--muted); font-size: 14px; margin-block-end: 0; }
</style>
