<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = { title: string; body?: string; children?: Snippet };
  let { title, body = "", children }: Props = $props();
</script>

<div class="empty">
  <div class="icon-wrap" aria-hidden="true">◎</div>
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
    padding: 56px 24px;
    text-align: center;
    color: var(--muted);
    border-radius: var(--radius-lg);
  }
  .icon-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: var(--fill);
    color: var(--accent);
    font-size: 24px;
  }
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
