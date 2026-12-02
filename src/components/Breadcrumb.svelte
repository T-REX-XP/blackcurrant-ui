<script lang="ts">
  import './breadcrumb.css';

  let { parents, current, label = 'Breadcrumb' }: {
    parents: { href: string; label: string }[];
    current: string;
    label?: string;
  } = $props();
</script>

<nav class="portal-breadcrumb" aria-label={label}>
  <ol>
    {#each parents as parent (parent.href)}
      <li><a href={parent.href} title={parent.label}>{parent.label}</a><span class="breadcrumb-divider" aria-hidden="true"></span></li>
    {/each}
    <li class="breadcrumb-current" aria-current="page">{current}</li>
  </ol>
</nav>
