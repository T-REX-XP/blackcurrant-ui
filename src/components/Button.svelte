<script lang="ts">
  import type { Snippet } from "svelte";
  let {
    label = "",
    children,
    icon,
    iconOnly = false,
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
    iconOnly?: boolean;
    disabled?: boolean;
    variant?: "primary" | "soft" | "ghost" | "ai" | "danger" | "positive" | "destructive";
    size?: "sm" | "md";
    type?: "button" | "submit";
    href?: string;
    target?: "_blank" | "_self";
    rel?: string;
    onclick?: (e: MouseEvent) => void;
    "aria-label"?: string;
    "aria-expanded"?: boolean;
    "aria-pressed"?: boolean;
    "aria-controls"?: string;
    "aria-disabled"?: boolean;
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
    data-icon-only={iconOnly || undefined}
    class:disabled
    href={disabled ? undefined : href}
    aria-disabled={disabled || undefined}
    aria-label={iconOnly ? rest["aria-label"] ?? label : rest["aria-label"]}
    title={iconOnly ? rest.title ?? label : rest.title}
    {...rest}
    >{#if icon}{@render icon()}{/if}{#if children}{@render children()}{:else if !iconOnly}{label}{/if}</a
  >
{:else}<button
    class="bc-button"
    data-variant={variant}
    data-size={size}
    data-icon-only={iconOnly || undefined}
    {type}
    {disabled}
    {onclick}
    aria-label={iconOnly ? rest["aria-label"] ?? label : rest["aria-label"]}
    title={iconOnly ? rest.title ?? label : rest.title}
    {...rest}
    >{#if icon}{@render icon()}{/if}{#if children}{@render children()}{:else if !iconOnly}{label}{/if}</button
  >{/if}
