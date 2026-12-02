(() => {
  if (typeof document === 'undefined') return;

  document.addEventListener('click', event => {
    const control = event.target.closest?.('[data-dialog-dismiss]');
    if (!control || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const dialog = control.closest('dialog[open]');
    if (!dialog || typeof dialog.close !== 'function') return;
    event.preventDefault();
    if (dialog.getAttribute('aria-busy') !== 'true') dialog.close();
  });

  document.addEventListener('cancel', event => {
    if (event.target.matches('dialog[aria-busy="true"]')) event.preventDefault();
  }, true);

  const showCopyControls = () => {
    document.querySelectorAll('[data-confirm-copy]').forEach(button => button.hidden = false);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showCopyControls, {once: true});
  else showCopyControls();

  document.addEventListener('click', async event => {
    const button = event.target.closest?.('[data-confirm-copy]');
    const dialog = button?.closest('dialog[open]');
    if (!dialog) return;
    const source = dialog.querySelector('[data-confirm-copy-source]');
    const status = dialog.querySelector('[data-confirm-copy-status]');
    if (!source || !status) return;
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      if (dialog.open) status.textContent = button.dataset.copied;
    } catch {
      if (!dialog.open) return;
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = button.dataset.copyFallback;
    }
  });
  document.addEventListener('close', event => {
    const status = event.target.querySelector?.('[data-confirm-copy-status]');
    if (status) status.textContent = '';
  }, true);
})();
