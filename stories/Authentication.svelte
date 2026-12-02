<script lang="ts">
  import Footer from '../src/components/Footer.svelte';
  import IdentitySignIn from '../src/components/IdentitySignIn.svelte';
  import LanguageSelect from '../src/components/LanguageSelect.svelte';
  import PageHeader from '../src/components/PageHeader.svelte';
  import SignInControl from '../src/components/SignInControl.svelte';
  import ThemeToggle from '../src/components/ThemeToggle.svelte';

  let theme = $state<'light' | 'dark'>('light');
</script>

<section class="sign-in" data-theme={theme}>
  <PageHeader title="Sign in">
    <SignInControl href="#sign-in">
      <ThemeToggle {theme} onchange={(value) => { theme = value; }} />
      <LanguageSelect />
    </SignInControl>
  </PageHeader>
  <div id="sign-in" class="methods">
    <h2>Identity provider</h2>
    <IdentitySignIn href="#provider" />
    <p id="provider">The consuming application supplies an authorized sign-in URL.</p>
  </div>
  <Footer />
</section>
<style>
  .sign-in { padding: 20px; color: var(--text); background: var(--bg); }
  .methods { padding-block: 12px; }
  h2 { font-size: 1rem; }
</style>
