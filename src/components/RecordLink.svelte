<script lang="ts">
  let { name, href, subtitle }: { name: string; href: string; subtitle?: string } = $props();
</script>

<div class="record">
  <a {href} title={name}>{name}</a>
  {#if subtitle}<span title={subtitle}>{subtitle}</span>{/if}
</div>

<style>
  .record { min-width: 0; display: grid; gap: 2px; }
  a, span { display: block; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  a { font-weight: 700; color: var(--text); }
  a:hover { text-decoration: underline; text-underline-offset: .16em; }
  span { color: var(--muted); font-size: .75rem; font-weight: 400; }
</style>
