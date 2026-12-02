/* Progressive enhancement: native checkboxes remain the submitted authority. */
(() => {
const tr=(source,values={})=>{let labels={};try{labels=JSON.parse(document.documentElement?.dataset?.localeMessages||'{}')}catch{}return (labels[source]??source).replace(/\{(\w+)\}/g,(token,key)=>Object.prototype.hasOwnProperty.call(values,key)?String(values[key]):token)};
  document.querySelectorAll('[data-tag-picker]').forEach(picker => {
    const control = picker.querySelector('[data-tag-control]');
    const tags = picker.querySelector('[data-tags]');
    const query = picker.querySelector('[data-tag-query]');
    const toggle = picker.querySelector('[data-tag-toggle]');
    const options = picker.querySelector('[data-tag-options]');
    const empty = picker.querySelector('[data-tag-empty]');
    const status = picker.querySelector('[data-tag-status]');
    const rows = [...options.querySelectorAll('[data-tag-option]')];
    const inputs = rows.map(row => row.querySelector('input'));
    const base = picker.closest('form')?.elements.namedItem(picker.dataset.baseField);
    const maximum = Number(picker.dataset.maximum);
    const plural = picker.dataset.baseField ? 'additional policies' : 'policies';
    const singular = picker.dataset.baseField ? 'additional policy' : 'policy';
    const title = input => input.closest('[data-tag-option]').querySelector('[data-tag-name]').firstChild.textContent.trim();
    const visible = () => inputs.filter(input => !input.disabled && !input.closest('[data-tag-option]').hidden);
    const setOpen = open => {
      options.hidden = !open;
      query.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-expanded', String(open));
    };
    const filter = () => {
      const term = query.value.trim().toLocaleLowerCase();
      rows.forEach((row, index) => row.hidden = inputs[index].dataset.tagId === base?.value || !title(inputs[index]).toLocaleLowerCase().includes(term));
      empty.hidden = rows.some(row => !row.hidden);
    };
    const render = () => {
      inputs.forEach(input => { if (input.dataset.tagId === base?.value) input.checked = false; });
      const selected = inputs.filter(input => input.checked);
      inputs.forEach(input => input.disabled = input.dataset.tagId === base?.value || (!input.checked && selected.length >= maximum));
      tags.replaceChildren();
      selected.forEach(input => {
        const chip = document.createElement('span');
        chip.className = 'tag-picker-tag';
        const label = document.createElement('span');
        label.textContent = title(input);
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'quiet';
        remove.setAttribute('aria-label', tr('Remove {p0}',{p0:title(input)}));
        remove.title = tr('Remove {p0}',{p0:title(input)});
        remove.textContent = '×';
        remove.addEventListener('click', () => {
          input.checked = false;
          render();
          query.focus();
        });
        chip.append(label, remove);
        tags.append(chip);
      });
      query.placeholder = selected.length ? tr("Add…") : tr("Add policies…");
      status.hidden = false;
      status.textContent = selected.length >= maximum ? tr('Maximum {p0} selections. Remove one to add another.',{p0:maximum}) : selected.length ? tr('Selected: {p0}',{p0:selected.length}) : tr('No selections');
      filter();
    };
    query.addEventListener('input', () => { filter(); setOpen(true); });
    query.addEventListener('click', () => setOpen(true));
    toggle.addEventListener('click', () => { const open = options.hidden; setOpen(open); query.focus(); });
    options.addEventListener('change', render);
    base?.addEventListener('change', render);
    picker.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !options.hidden) { event.preventDefault(); event.stopPropagation(); setOpen(false); query.focus(); }
      if (event.target === query && event.key === 'Enter') { event.preventDefault(); setOpen(true); visible()[0]?.focus(); }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (event.target !== query && !inputs.includes(event.target)) return;
        event.preventDefault(); setOpen(true);
        const choices = visible(), index = choices.indexOf(document.activeElement);
        (event.key === 'ArrowDown' ? choices[index + 1] || choices[0] : choices[index - 1] || choices.at(-1))?.focus();
      }
    });
    // Close after a keyboard focus move, not on pointer focusout: this popup is
    // in flow, so collapsing it on mousedown would move a clicked Save button.
    document.addEventListener('keyup', event => { if (event.key === 'Tab' && !picker.contains(document.activeElement)) setOpen(false); });
    document.addEventListener('click', event => { if (!picker.contains(event.target)) setOpen(false); });
    // Reset waits for the browser to restore default checkbox and select values.
    picker.closest('form')?.addEventListener('reset', () => setTimeout(render, 0));
    window.addEventListener('pageshow', render);
    control.hidden = false;
    picker.classList.add('tag-picker-enhanced');
    render();
    setOpen(false);
  });
})();
