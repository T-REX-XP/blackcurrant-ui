<script lang="ts">
  import { untrack } from "svelte";
  import Button from "./Button.svelte";
  import PasswordInput from "./PasswordInput.svelte";

  let { busy = false, error = "", email = "", password = "", onsubmit, translate = (text: string) => text }: {
    busy?: boolean;
    error?: string;
    email?: string;
    password?: string;
    onsubmit?: (credentials: { email: string; password: string }) => void;
    translate?: (text: string) => string;
  } = $props();

  let localEmail = $state(untrack(() => email));
  let localPassword = $state(untrack(() => password));
</script>

<form aria-busy={busy} onsubmit={(event) => {
  event.preventDefault();
  if (!busy) onsubmit?.({ email: localEmail, password: localPassword });
}}>
  <label>
    <span>{translate("Email")}</span>
    <input type="email" name="email" autocomplete="username" inputmode="email" bind:value={localEmail} required />
  </label>
  <label>
    <span>{translate("Password")}</span>
    <PasswordInput name="password" autocomplete="current-password" bind:value={localPassword} required
      showLabel={translate("Show password")} hideLabel={translate("Hide password")} />
  </label>
  {#if error}<p class="error" role="alert">{error}</p>{/if}
  <Button type="submit" variant="primary" label={translate(busy ? "Signing in…" : "Sign in")} disabled={busy} />
</form>

<style>
  form, label { display: flex; flex-direction: column; min-inline-size: 0; }
  form { gap: 16px; }
  label { gap: 6px; color: var(--muted); font-size: 13px; font-weight: 500; }
  input {
    inline-size: 100%;
    box-sizing: border-box;
    min-block-size: var(--touch, 44px);
    padding: 12px 14px;
    color: var(--text);
    background: var(--fill);
    border: 0;
    border-radius: var(--radius-lg);
    font: inherit;
    font-size: 16px;
  }
  input:focus-visible { outline: 3px solid var(--bc-focus, var(--accent)); outline-offset: 2px; }
  .error {
    margin: 0;
    padding: 10px 14px;
    border-radius: var(--radius-md);
    background: var(--danger-muted);
    color: var(--danger);
    font-size: 13px;
    overflow-wrap: anywhere;
  }
  @media (max-height: 760px) and (max-aspect-ratio: 5 / 4) {
    form { gap: 12px; }
  }
</style>
