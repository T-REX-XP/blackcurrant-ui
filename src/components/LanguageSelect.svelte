<script lang="ts">
  let { label = "Language" }: { label?: string } = $props();
</script>

<label class="bc-language-field"><span>{label}</span><select aria-label="Interface language"><option value="en">English</option></select></label>
