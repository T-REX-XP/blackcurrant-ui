<script lang="ts">
  import Button from "./Button.svelte";
  let { href, variant = "primary", translate = (text: string) => text }: { href: string; variant?: "primary" | "soft"; translate?: (text: string) => string } = $props();
</script>
<Button {href} {variant} data-sveltekit-reload data-identity-sign-in>
  <svg width="24" height="24" viewBox="0 0 256 256" aria-hidden="true"><rect width="256" height="256" rx="60" fill="#24312e"/><g transform="translate(32 32) scale(3)"><path d="M32 6L54 16V32C54 43 45 53 32 60C19 53 10 43 10 32V16Z" fill="#fff"/><path d="M32 6L54 16V29L40 23Z" fill="#b1d4bb"/><circle cx="32" cy="29" r="7" fill="#24312e"/><path d="M29 34H35L38 47H26Z" fill="#24312e"/></g></svg>
  <span>{translate("Continue with BlackCurrant ID")}</span>
</Button>
