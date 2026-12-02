<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = { title: string; body?: string; children?: Snippet; illustration?: Snippet };
  let { title, body = "", children, illustration }: Props = $props();
</script>

<div class="empty">
  {#if illustration}<div class="illustration" aria-hidden="true">{@render illustration()}</div>{/if}
  <strong>{title}</strong>
  {#if body}<p>{body}</p>{/if}
  {#if children}<div class="action">{@render children()}</div>{/if}
</div>

<style>
  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    border: 0;
    background: var(--fill);
    padding: clamp(24px, 5vw, 48px) 20px;
    text-align: center;
    color: var(--muted);
    border-radius: var(--radius-lg);
  }
  .illustration {
    display: grid;
    place-items: center;
    inline-size: min(220px, 100%);
    --placeholder-ink: var(--muted);
    --placeholder-accent: var(--accent);
    --placeholder-soft: var(--soft);
    --placeholder-surface: var(--bg-card);
  }
  .illustration :global(svg) { display: block; inline-size: 100%; }
  strong {
    display: block;
    color: var(--text);
    font-size: var(--type-headline);
    font-weight: 500;
  }
  p {
    margin: 0;
    max-width: 22rem;
    font-size: 14px;
    line-height: 1.45;
  }
  .action {
    margin-top: 10px;
  }
</style>
