<script lang="ts">
let { translate = (source: string) => source }: { translate?: (source: string) => string } = $props();
</script>
<footer class="bc-footer">
  <small>© {new Date().getFullYear()} BlackCurrant. {translate("All rights reserved.")}</small>
</footer>
