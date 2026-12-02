<script lang="ts">
  type Props = {
    value?: number;
    onchange?: (value: number) => void;
    disabled?: boolean;
    label?: string;
    optionLabel?: (rating: number) => string;
  };
  let { value = 0, onchange, disabled = false, label = "Star rating",
    optionLabel = (rating) => rating + (rating === 1 ? " star" : " stars") }: Props = $props();
</script>

<div class="picker" role="group" aria-label={label}>
  {#each [1, 2, 3, 4, 5] as i (i)}
    <button
      type="button"
      class="pick"
      class:active={i <= value}
      aria-label={optionLabel(i)}
      aria-pressed={i === value}
      {disabled}
      onclick={() => onchange?.(i)}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.8 6.2 20.3l1.1-6.4L2.6 9.3l6.5-.9L12 2.5z"
          fill={i <= value ? "currentColor" : "none"}
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  {/each}
</div>

<style>
  .picker {
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }
  .pick {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: var(--touch);
    min-height: var(--touch);
    padding: 0;
    border: 0;
    border-radius: var(--radius-full);
    background: transparent;
    color: color-mix(in srgb, var(--muted) 50%, transparent);
    cursor: pointer;
  }
  .pick.active {
    color: var(--accent);
  }
  .pick:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .pick:not(:disabled):active {
    transform: scale(0.95);
  }
</style>
