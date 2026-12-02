<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    label = "",
    children,
    icon,
    disabled = false,
    variant = "soft",
    size = "md",
    type = "button",
    href,
    onclick,
    ...rest
  }: {
    label?: string;
    children?: Snippet;
    icon?: Snippet;
    disabled?: boolean;
    variant?: "primary" | "soft" | "ghost" | "ai" | "danger" | "positive" | "destructive";
    size?: "sm" | "md";
    type?: "button" | "submit";
    href?: string;
    onclick?: (e: MouseEvent) => void;
    "aria-label"?: string;
    title?: string;
    id?: string;
    "data-dialog-dismiss"?: boolean;
    "data-sveltekit-reload"?: boolean;
    "data-identity-sign-in"?: boolean;
  } = $props();
</script>

{#if href}<a
    class="bc-button"
    data-variant={variant}
    data-size={size}
    class:disabled
    href={disabled ? undefined : href}
    aria-disabled={disabled || undefined}
    {...rest}
    >{#if icon}{@render icon()}{/if}{#if children}{@render children()}{:else}{label}{/if}</a
  >
{:else}<button
    class="bc-button"
    data-variant={variant}
    data-size={size}
    {type}
    {disabled}
    {onclick}
    {...rest}
    >{#if icon}{@render icon()}{/if}{#if children}{@render children()}{:else}{label}{/if}</button
  >{/if}
