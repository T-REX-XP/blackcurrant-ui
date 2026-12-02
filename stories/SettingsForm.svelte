<script lang="ts">
  import Button from '../src/components/Button.svelte';
  import TextField from '../src/components/TextField.svelte';
  import MultiSelectField from '../src/components/MultiSelectField.svelte';
  import Select from '../src/components/Select.svelte';
  import PasswordInput from '../src/components/PasswordInput.svelte';
  import ToggleField from '../src/components/ToggleField.svelte';

  let { mode = 'edit' }: { mode?: 'edit' | 'invalid' | 'readonly' } = $props();
  const formId = $props.id();
  let name = $state('');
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

<form onsubmit={save}>
  <h2>Application access</h2>
  <TextField name="name" label="Application name" placeholder="Weather Desk" required maxlength={80} bind:value={name} disabled={readOnly} />
  <TextField name="callback" label="HTTPS callback URL" type="url" required bind:value={callback}
    placeholder="https://example.test/auth/callback" help="Enter an exact callback URL."
    error={mode === 'invalid' ? 'This callback is already registered.' : undefined} disabled={readOnly} />
  <div class="field">
    <label for={formId + '-account-type'}>Account type</label>
    <Select id={formId + '-account-type'} name="type" ariaLabel="Account type" options={matchingTypes}
      searchLabel="Search account types" searchMessage={matchingTypes.length === 0 ? "No account types match." : undefined} onsearch={(value) => { search = value; }}
      selectedLabel={accountTypes.find((item) => item.value === accountType)?.label} bind:value={accountType} disabled={readOnly} />
  </div>
  <MultiSelectField name="permissions" label="Permissions" help="Choose the actions this application may perform."
    {options} bind:value={scopes} disabled={readOnly} />
  <div class="field">
    <label for={formId + '-password'}>Client password</label>
    <PasswordInput id={formId + '-password'} name="password" autocomplete="off" bind:value={password} disabled={readOnly} />
  </div>
  <ToggleField name="verified" label="Require verified email" bind:checked={verified} disabled={readOnly} />
  <div><Button label="Save application" variant="primary" type="submit" disabled={readOnly} /></div>
  {#if result}<p role="status">{result}</p>{/if}
</form>

<style>
  form { display: grid; gap: 16px; max-inline-size: 30rem; }
  .field { display: grid; gap: 6px; }
  label { font-size: .875rem; font-weight: 600; }
  h2, p { margin: 0; }
</style>
