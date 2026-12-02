<script lang="ts">
  import Button from "./Button.svelte";
  import IdentityMark from "./IdentityMark.svelte";
  let { href, variant = "primary", translate = (text: string) => text }: { href: string; variant?: "primary" | "soft"; translate?: (text: string) => string } = $props();
</script>
<Button {href} {variant} data-sveltekit-reload data-identity-sign-in>
  <IdentityMark size={24} />
  <span>{translate("Continue with BlackCurrant ID")}</span>
</Button>
