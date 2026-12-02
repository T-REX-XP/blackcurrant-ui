<script lang="ts">
  type Props = {
    translate?: (source: string) => string;
    value: string;
    placeholder?: string;
    label?: string;
    compact?: boolean;
    shape?: "rounded" | "default";
    shortcut?: string;
    asForm?: boolean;
    onkeydown?: (event: KeyboardEvent) => void;
    oninput?: (value: string) => void;
    onsubmit?: () => void;
    inputEl?: HTMLInputElement | null;
  };
  let {
    translate = (source: string) => source,
    value,
    placeholder = "Search apps",
    label,
    compact = false,
    shape = "default",
    shortcut,
    asForm = true,
    onkeydown,
    oninput,
    onsubmit,
    inputEl = $bindable(null),
  }: Props = $props();
  let focused = $state(false);
</script>

<svelte:element this={asForm ? "form" : "div"}
  class="bc-search"
  data-shape={shape}
  data-shortcut={shortcut && !value ? "" : undefined}
  class:focused
  class:compact
  role={asForm ? "search" : undefined}
  onsubmit={(e: Event) => {
    e.preventDefault();
    onsubmit?.();
  }}
>
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle
      cx="11"
      cy="11"
      r="7"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    />
    <path
      d="M20 20l-3.2-3.2"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
    />
  </svg>
  <input
    class="search"
    style:border-radius={shape === "rounded" ? "var(--radius-full)" : undefined}
    type="search"
    {onkeydown}
    bind:this={inputEl}
    {value}
    {placeholder}
    aria-label={label ?? placeholder}
    oninput={(e) => oninput?.((e.currentTarget as HTMLInputElement).value)}
    onfocus={() => (focused = true)}
    onblur={() => (focused = false)}
  />
  {#if value}
    <button
      type="button"
      class="clear"
      aria-label={translate("Clear search")}
      title={translate("Clear search")}
      onclick={() => { oninput?.(""); inputEl?.focus(); }}
    >
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"
        ><path
          d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z"
        /></svg
      >
    </button>
  {:else if shortcut}
    <kbd aria-hidden="true">{shortcut}</kbd>
  {/if}
</svelte:element>
