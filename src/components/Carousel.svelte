<script lang="ts">
  import type { Snippet } from 'svelte';
  import Button from './Button.svelte';
  import GridActionIcon from './GridActionIcon.svelte';
  type Slide = { id: string; label: string };
  let { label, slides, slide, index = $bindable(0), translate = (text) => text }: {
    label: string; slides: Slide[]; slide: Snippet<[Slide]>;
    index?: number; translate?: (text: string) => string;
  } = $props();
  const current = $derived(Math.min(Math.max(0, Math.trunc(index) || 0), Math.max(0, slides.length - 1)));
  function move(next: number) {
    index = Math.min(Math.max(0, next), Math.max(0, slides.length - 1));
  }
</script>

{#if slides.length}
  <section class="carousel" aria-label={label} aria-roledescription={translate('Carousel')}>
    <div aria-live="polite">
      {#key slides[current].id}
        <div role="group" aria-roledescription={translate('Slide')}
          aria-label={slides[current].label + ' (' + (current + 1) + ' / ' + slides.length + ')'}>
          {@render slide(slides[current])}
        </div>
      {/key}
    </div>
    {#if slides.length > 1}
      <div class="controls" role="group" aria-label={translate('Slide controls')}>
        <Button label={translate('Previous slide')} iconOnly onclick={() => move(current - 1)} aria-disabled={current === 0 || undefined}>
          {#snippet icon()}<GridActionIcon name="previous" />{/snippet}
        </Button>
        <div class="dots">
          {#each slides as item, i (item.id)}
            <button type="button" class="dot" aria-label={item.label} aria-current={i === current ? 'true' : undefined}
              onclick={() => move(i)} onkeydown={(event) => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                event.preventDefault();
                const forward = (event.key === 'ArrowRight') !== (getComputedStyle(event.currentTarget).direction === 'rtl');
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1
                  : Math.min(Math.max(0, i + (forward ? 1 : -1)), slides.length - 1);
                move(next);
                event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus();
              }}><span></span></button>
          {/each}
        </div>
        <Button label={translate('Next slide')} iconOnly onclick={() => move(current + 1)} aria-disabled={current === slides.length - 1 || undefined}>
          {#snippet icon()}<GridActionIcon name="open" />{/snippet}
        </Button>
      </div>
    {/if}
  </section>
{/if}

<style>
  .carousel { min-inline-size: 0; display: grid; gap: 12px; }
  .controls { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 8px; }
  .dots { display: flex; flex-wrap: wrap; justify-content: center; }
  .dot { display: grid; place-items: center; color: var(--muted); min-inline-size: 36px; min-block-size: var(--touch);
    border: 0; border-radius: var(--bc-control-radius); background: transparent; cursor: pointer; }
  .dot span { inline-size: 8px; block-size: 8px; border-radius: 50%; border: 1px solid currentColor; }
  .dot[aria-current] { color: var(--accent); }
  .dot[aria-current] span { background: currentColor; }
  .dot:focus-visible { outline: 2px solid var(--bc-focus); }
  .controls :global(button[aria-disabled='true']) { opacity: .55; cursor: default; }
  .controls :global(svg:dir(rtl)) { transform: scaleX(-1); }
</style>
