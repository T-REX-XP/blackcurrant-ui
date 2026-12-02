/* Server-rendered adapter for the shared theme contract; included under BBID's CSP hash. */
(() => {
  const tr=source=>{let labels={};try{labels=JSON.parse(document.documentElement?.dataset?.localeMessages||'{}')}catch{}return labels[source]??source};
  let theme = 'light';
  try { const stored = localStorage.getItem('blackcurrant-theme') || localStorage.getItem('bb-world-theme'); theme = stored === 'dark' || stored === 'light' ? stored : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch {}
  const apply = () => {
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector('[data-theme-toggle]');
    if (button) { const label = theme === 'dark' ? tr('Switch to light theme') : tr('Switch to dark theme'); button.setAttribute('aria-label', label); button.title = label; button.setAttribute('aria-pressed', String(theme === 'dark')); }
  };
  apply();
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('blackcurrant-theme', theme); } catch {}
    apply();
  });
})();
