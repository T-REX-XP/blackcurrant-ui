<script lang="ts">
  import BetaTag from '../src/components/BetaTag.svelte';
  import NewTabIcon from '../src/components/NewTabIcon.svelte';
  import Stat from '../src/components/Stat.svelte';
</script>

<section aria-label="Catalog summary">
  <h2>Catalog summary <BetaTag /></h2>
  <div class="metrics">
    <Stat label="Published listings" value={28} />
    <Stat label="Awaiting review" value={3} />
  </div>
  <a href="https://github.com/T-REX-XP/blackcurrant-ui/blob/main/docs/components.md" target="_blank" rel="noopener">
    Component catalog <NewTabIcon />
  </a>
</section>
<style>
  .metrics { display: flex; flex-wrap: wrap; margin-block: 12px; }
  a { display: inline-flex; gap: 6px; align-items: center; }
</style>
