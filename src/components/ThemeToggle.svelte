<script lang="ts">
  import type { Theme } from "./theme.ts";
  let { theme, onchange, translate = (source: string) => source }: { theme: Theme; onchange?: (theme: Theme) => void; translate?: (source: string) => string } = $props();
</script>

<button class="bc-theme-toggle" type="button" aria-label={theme === "dark" ? translate("Switch to light theme") : translate("Switch to dark theme")} aria-pressed={theme === "dark"} title={theme === "dark" ? translate("Switch to light theme") : translate("Switch to dark theme")} onclick={() => onchange?.(theme === "dark" ? "light" : "dark")}>
  <span class="bc-theme-sun"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg></span>
  <span class="bc-theme-moon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15A8 8 0 0 1 9 4a8 8 0 1 0 11 11Z"/></svg></span>
</button>
