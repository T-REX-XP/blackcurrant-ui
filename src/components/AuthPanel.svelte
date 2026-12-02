<script lang="ts">
  import type { Snippet } from "svelte";

  let { brand, title, lead, kicker, notice, children, footer }: {
    brand?: Snippet;
    title: string;
    lead?: string;
    kicker?: string;
    notice?: Snippet;
    children: Snippet;
    footer?: Snippet;
  } = $props();
  const headingId = $props.id();
</script>

<section class="auth-panel" aria-labelledby={headingId}>
  <header>
    {@render brand?.()}
    {#if kicker}<p class="kicker">{kicker}</p>{/if}
    <h1 id={headingId}>{title}</h1>
    {#if lead}<p class="lead">{lead}</p>{/if}
  </header>
  <div class="content">
    {#if notice}<div class="notice" role="note">{@render notice()}</div>{/if}
    {@render children()}
    {#if footer}<footer>{@render footer()}</footer>{/if}
  </div>
</section>

<style>
  .auth-panel {
    inline-size: min(100%, 28rem);
    min-inline-size: 0;
    margin-inline: auto;
    border: 1px solid var(--line);
    border-radius: var(--radius-xl);
    background: var(--bg-card);
    color: var(--text);
    box-shadow: var(--shadow-lg);
    overflow: hidden;
  }
  header { padding: clamp(20px, 4vw, 28px); border-block-end: 1px solid var(--line); }
  .content { padding: clamp(20px, 4vw, 24px); }
  h1 { margin: 0; font-size: 1.5rem; line-height: 1.2; letter-spacing: -.02em; overflow-wrap: anywhere; }
  header :global(.bc-brand-lockup) { margin-block-end: 24px; }
  .lead, .kicker { margin: 8px 0 0; color: var(--muted); font-size: 14px; }
  .kicker { margin: 0 0 6px; font-size: 12px; font-weight: 600; }
  .notice {
    margin-block-end: 16px;
    padding: 12px 14px;
    border: 1px solid var(--line);
    border-inline-start: 3px solid var(--accent);
    border-radius: var(--radius-md);
    background: var(--fill);
    color: var(--muted);
    font-size: 13px;
    overflow-wrap: anywhere;
  }
  footer { margin-block-start: 20px; color: var(--muted); font-size: 14px; }
</style>
