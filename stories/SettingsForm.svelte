<script lang="ts">
  import { untrack } from 'svelte';
  import Skeleton from '../src/components/Skeleton.svelte';
  import InfoHint from '../src/components/InfoHint.svelte';
  import { required, minLength, httpsUrl } from '../src/components/validators.ts';
  import GridActionIcon from '../src/components/GridActionIcon.svelte';
  import Button from '../src/components/Button.svelte';
  import TextField from '../src/components/TextField.svelte';
  import MultiSelectField from '../src/components/MultiSelectField.svelte';
  import Select from '../src/components/Select.svelte';
  import PasswordInput from '../src/components/PasswordInput.svelte';
  import ToggleField from '../src/components/ToggleField.svelte';

  let { mode = 'edit', embedded = false, initialName = '', onexit }: { mode?: 'edit' | 'invalid' | 'readonly' | 'loading'; embedded?: boolean; initialName?: string; onexit?: () => void } = $props();
  const formId = $props.id();
  let name = $state(untrack(() => initialName));
  let aiMessage = $state('');
  let callback = $state('');
  let password = $state('');
  let accountType = $state('publisher');
  let scopes = $state(['catalog']);
  let verified = $state(true);
  let search = $state('');
  let result = $state('');
  const readOnly = $derived(mode === 'readonly');
  const accountTypes = [
    { value: 'publisher', label: 'Publisher' },
    { value: 'reviewer', label: 'Reviewer' },
    { value: 'admin', label: 'Administrator', disabled: true },
  ];
  const matchingTypes = $derived(accountTypes.filter((item) => item.label.toLowerCase().includes(search.toLowerCase())));
  const options = [
    { id: 'catalog', label: 'Read catalog', description: 'List published applications and releases.' },
    { id: 'publish', label: 'Publish releases', description: 'Manage releases for applications you own.' },
    { id: 'review', label: 'Review submissions', description: 'Assigned by a workspace administrator.', disabled: true },
  ];

  function save(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const values = new FormData(form);
    const selected = options.filter((option) => values.has('permissions.' + option.id)).length;
    result = 'Saved ' + values.get('name') + ' with ' + selected + ' selected permissions.';
  }
</script>

{#if mode === 'loading'}
  <div class="form-loading" role="status" aria-label="Loading application settings">
    {#each [3, 2] as fields (fields)}
      <div class="section-loading">
        <Skeleton width="9rem" height="20px" />
        {#each Array(fields) as _, i (i)}
          <div class="field"><Skeleton width="6rem" height="14px" /><Skeleton height="var(--bc-control-height)" /></div>
        {/each}
      </div>
    {/each}
    <div class="form-actions"><Skeleton width="64px" height="var(--bc-control-height)" /><Skeleton width="128px" height="var(--bc-control-height)" /></div>
  </div>
{:else}
<form class:embedded onsubmit={save}>
  <fieldset>
    <legend>Application details</legend>
  <TextField name="name" label="Application name" placeholder="Weather Desk" required validators={[required("Enter an application name."), minLength(3, "Use at least three characters.")]} maxlength={80} bind:value={name} disabled={readOnly} />
  <TextField name="callback" label="HTTPS callback URL" type="url" required validators={[required("Enter a callback URL."), httpsUrl("Use an HTTPS callback URL.")]} bind:value={callback}
    placeholder="https://example.test/auth/callback" help="Enter an exact callback URL."
    error={mode === 'invalid' ? 'This callback is already registered.' : undefined} disabled={readOnly} />
  <InfoHint label="About callback URLs">The callback URL must match the application's registered redirect exactly.</InfoHint>
  <div class="field">
    <label for={formId + '-account-type'}>Account type</label>
    <Select id={formId + '-account-type'} name="type" ariaLabel="Account type" options={matchingTypes}
      searchLabel="Search account types" searchMessage={matchingTypes.length === 0 ? "No account types match." : undefined} onsearch={(value) => { search = value; }}
      selectedLabel={accountTypes.find((item) => item.value === accountType)?.label} bind:value={accountType} disabled={readOnly} />
  </div>
    <Button label="Suggest name with AI" variant="ai" disabled={readOnly} onclick={() => {
      name = 'Weather Desk';
      aiMessage = 'Demo suggestion applied. Review the name before saving.';
    }}>
      {#snippet icon()}<GridActionIcon name="sparkles" />{/snippet}
    </Button>
    {#if aiMessage}<p role="status">{aiMessage}</p>{/if}
  </fieldset>
  <fieldset>
    <legend>Access and security</legend>
  <MultiSelectField name="permissions" label="Permissions" help="Choose the actions this application may perform."
    {options} bind:value={scopes} disabled={readOnly} />
  <div class="field">
    <label for={formId + '-password'}>Client password</label>
    <PasswordInput id={formId + '-password'} name="password" autocomplete="off" bind:value={password} disabled={readOnly} />
  </div>
  <ToggleField name="verified" label="Require verified email" bind:checked={verified} disabled={readOnly} />
  </fieldset>
  <div class="form-actions">
    {#if onexit}<Button label="Exit" onclick={onexit} />{/if}
    <Button label="Save application" variant="primary" type="submit" disabled={readOnly} />
  </div>
  {#if result}<p role="status">{result}</p>{/if}
</form>
{/if}

<style>
  form { display: grid; gap: 16px; max-inline-size: 30rem; }
  .field { display: grid; gap: 6px; }
  label { font-size: .875rem; font-weight: 600; }
  .form-loading { max-inline-size: 56rem; display: grid; gap: 16px; }
  .section-loading { display: grid; gap: 16px; padding: 18px; border: 1px solid var(--line); border-radius: var(--bc-card-radius); }
  .embedded { max-inline-size: 56rem; }
  fieldset { display: grid; gap: 16px; min-inline-size: 0; margin: 0; padding: 18px; border: 1px solid var(--line); border-radius: var(--bc-card-radius); }
  legend { padding-inline: 6px; font-size: 16px; font-weight: 650; }
  .form-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
  p { margin: 0; }
</style>
