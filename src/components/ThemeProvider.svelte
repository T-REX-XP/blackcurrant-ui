<script lang="ts">
  import type { Snippet } from 'svelte';
  import './tokens.css';
  import './layouts.css';
  type Palette = Partial<Record<'canvas' | 'surface' | 'subtle' | 'text' | 'muted' | 'border' | 'accent' | 'onAccent' | 'soft' | 'focus' | 'controlBorder' | 'danger' | 'success' | 'warning', string>>;
  let { mode = 'light', palette = {}, font, children }: {
    mode?: 'light' | 'dark'; palette?: Palette; font?: string; children: Snippet;
  } = $props();
</script>

<div class="bc-theme-provider" data-theme={mode}
  style:--bg={palette.canvas}
  style:--bg-card={palette.surface}
  style:--bg-elev={palette.subtle}
  style:--fill={palette.subtle}
  style:--text={palette.text}
  style:--ink={palette.text}
  style:--muted={palette.muted}
  style:--line={palette.border}
  style:--accent={palette.accent}
  style:--on-accent={palette.onAccent}
  style:--soft={palette.soft}
  style:--surface-highlight={palette.soft}
  style:--bc-focus={palette.focus}
  style:--input-bg={palette.surface}
  style:--input-border={palette.controlBorder ?? palette.border}
  style:--bc-border={palette.border}
  style:--bc-surface={palette.surface}
  style:--bc-text={palette.text}
  style:--bc-accent-soft={palette.soft}
  style:--bc-action={palette.accent}
  style:--bc-on-action={palette.onAccent}
  style:--danger={palette.danger}
  style:--ok={palette.success}
  style:--warning={palette.warning}
  style:--font={font}>
  {@render children()}
</div>
