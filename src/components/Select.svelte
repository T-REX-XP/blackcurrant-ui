<script lang="ts">
  import { onMount } from "svelte";
  import SearchField from "./SearchField.svelte";

  export type SelectOption = {
    value: string;
    label: string;
    disabled?: boolean;
  };

  type Props = {
    value?: string;
    fit?: boolean;
    options: SelectOption[];
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    id?: string;
    name?: string;
    ariaLabel?: string;
    onchange?: (value: string) => void;
    searchLabel?: string;
    searchMessage?: string;
    onsearch?: (query: string) => void;
    selectedLabel?: string;
  };

  let {
    value = $bindable(""),
    fit = false,
    options,
    placeholder = "Select…",
    disabled = false,
    required = false,
    id,
    name,
    ariaLabel,
    onchange,
    searchLabel,
    searchMessage,
    onsearch,
    selectedLabel,
  }: Props = $props();

  let open = $state(false);
  let highlight = $state(-1);
  let rootEl: HTMLDivElement | null = $state(null);
  let triggerEl: HTMLButtonElement | null = $state(null);
  let listEl: HTMLUListElement | null = $state(null);
  let menuStyle = $state("");
  let searchInput: HTMLInputElement | null = $state(null);
  let searchQuery = $state("");
  let typeaheadText = "";
  let typeaheadAt = 0;
  const typeaheadTimeout = 700;
  const selectId = $props.id();
  const listId = `${selectId}-listbox`;
  const activeOptionId = $derived(
    highlight >= 0 && options[highlight] && !options[highlight].disabled
      ? `${selectId}-option-${highlight}`
      : undefined,
  );

  const selected = $derived(options.find((o) => o.value === value) ?? null);
  const displayLabel = $derived(selectedLabel ?? selected?.label ?? placeholder);
  const showPlaceholder = $derived(!selected && !selectedLabel);

  function placeMenu() {
    if (!triggerEl) return;
    const rect = triggerEl.getBoundingClientRect();
    const gap = 6;
    const maxH = Math.min(280, window.innerHeight * 0.5);
    const spaceBelow = window.innerHeight - rect.bottom - gap;
    const spaceAbove = rect.top - gap;
    const openUp = spaceBelow < Math.min(maxH, 160) && spaceAbove > spaceBelow;
    const height = Math.min(maxH, openUp ? spaceAbove : spaceBelow);
    const vertical = openUp
      ? "bottom:" + Math.round(window.innerHeight - rect.top + gap) + "px"
      : "top:" + Math.round(rect.bottom + gap) + "px";
    const left = Math.min(rect.left, window.innerWidth - rect.width - 8);
    menuStyle = [
      vertical,
      `left:${Math.round(Math.max(8, left))}px`,
      `width:${Math.round(rect.width)}px`,
      `max-height:${Math.round(Math.max(120, height))}px`,
    ].join(";");
  }

  function close(restoreFocus = false) {
    open = false;
    highlight = -1;
    clearTypeahead();
    if (restoreFocus) triggerEl?.focus();
  }

  function openMenu(preferLast = false) {
    if (disabled) return;
    clearTypeahead();
    open = true;
    if (searchLabel) {
      searchQuery = "";
      onsearch?.("");
    }
    placeMenu();
    const idx = options.findIndex((o) => o.value === value && !o.disabled);
    highlight = idx >= 0 ? idx : options.findIndex((o) => !o.disabled);
    if (idx < 0 && preferLast) moveToLast();
    queueMicrotask(() => {
      if (!open) return;
      placeMenu();
      (searchInput ?? listEl)?.focus();
      scrollHighlightIntoView();
    });
  }

  function toggle() {
    if (open) close();
    else openMenu();
  }

  function pick(opt: SelectOption) {
    if (opt.disabled) return;
    value = opt.value;
    onchange?.(opt.value);
    close(true);
  }

  function onTriggerKey(e: KeyboardEvent) {
    if (disabled) return;
    if (
      e.key === "ArrowDown" ||
      e.key === "ArrowUp" ||
      e.key === "Enter" ||
      e.key === " "
    ) {
      e.preventDefault();
      if (!open) openMenu(e.key === "ArrowUp");
      else if (e.key === "Enter" || e.key === " ") {
        const opt = options[highlight];
        if (opt) pick(opt);
      } else if (e.key === "ArrowDown") move(1);
      else if (e.key === "ArrowUp") move(-1);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation();
      close(true);
    } else typeahead(e);
  }

  function onSearchKey(event: KeyboardEvent) {
    if (event.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    } else if (event.key === "Tab") {
      close(true);
    } else if (event.key === "Enter" || event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (event.key === "Enter") {
        const option = options[highlight];
        if (option) pick(option);
      } else {
        if (event.key === "ArrowUp") moveToLast();
        else moveToFirst();
        listEl?.focus();
      }
    }
  }

  function onListKey(e: KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const opt = options[highlight];
      if (opt) pick(opt);
    } else if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
      }
      // For Tab, let the browser continue from the trigger to the next control.
      close(true);
    } else if (searchInput && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      searchInput.focus();
      searchQuery += e.key;
      onsearch?.(searchQuery);
    } else if (e.key === "Home") {
      e.preventDefault();
      moveToFirst();
    } else if (e.key === "End") {
      e.preventDefault();
      moveToLast();
    } else typeahead(e);
  }

  function clearTypeahead() {
    typeaheadText = "";
    typeaheadAt = 0;
  }

  function typeahead(event: KeyboardEvent) {
    if (
      disabled ||
      event.isComposing ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.key.length !== 1 ||
      event.key === " "
    )
      return;
    event.preventDefault();
    const wasOpen = open;
    const selectedIndex = options.findIndex(
      (option) => option.value === value && !option.disabled,
    );
    if (!open) openMenu();
    const now = Date.now();
    const previous = now - typeaheadAt < typeaheadTimeout ? typeaheadText : "";
    const character = event.key.toLocaleLowerCase();
    // Repeated letters cycle matching options; other letters refine the prefix.
    const cycling = previous === character;
    typeaheadText = cycling ? character : previous + character;
    typeaheadAt = now;
    const start =
      !previous || cycling
        ? (wasOpen ? highlight : selectedIndex) + 1
        : Math.max(highlight, 0);
    for (let step = 0; step < options.length; step++) {
      const index = (start + step) % options.length;
      const option = options[index];
      if (
        !option.disabled &&
        option.label.trimStart().toLocaleLowerCase().startsWith(typeaheadText)
      ) {
        highlight = index;
        scrollHighlightIntoView();
        return;
      }
    }
  }

  function move(delta: number) {
    clearTypeahead();
    if (!options.length) return;
    let i = highlight;
    for (let n = 0; n < options.length; n++) {
      i = (i + delta + options.length) % options.length;
      if (!options[i]?.disabled) {
        highlight = i;
        scrollHighlightIntoView();
        return;
      }
    }
  }

  function moveToFirst() {
    clearTypeahead();
    highlight = options.findIndex((o) => !o.disabled);
    scrollHighlightIntoView();
  }

  function moveToLast() {
    clearTypeahead();
    highlight = -1;
    for (let i = options.length - 1; i >= 0; i--) {
      if (!options[i]?.disabled) {
        highlight = i;
        scrollHighlightIntoView();
        return;
      }
    }
  }

  function scrollHighlightIntoView() {
    queueMicrotask(() => {
      const item = listEl?.querySelector<HTMLElement>(
        `[data-index="${highlight}"]`,
      );
      item?.scrollIntoView({ block: "nearest" });
    });
  }

  onMount(() => {
    const onDoc = (e: PointerEvent) => {
      if (!open || !rootEl) return;
      if (!rootEl.contains(e.target as Node)) close();
    };
    const onReposition = () => {
      if (open) placeMenu();
    };
    document.addEventListener("pointerdown", onDoc);
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      document.removeEventListener("pointerdown", onDoc);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  });

  $effect(() => {
    if (!open) return;
    if (disabled) {
      close(true);
      return;
    }
    if (!options[highlight] || options[highlight].disabled) {
      const chosen = options.findIndex(
        (option) => option.value === value && !option.disabled,
      );
      highlight =
        chosen >= 0 ? chosen : options.findIndex((option) => !option.disabled);
    }
  });
</script>

<div class="select" class:fit class:open class:disabled bind:this={rootEl}>
  {#if name}
    <input type="hidden" {name} {value} {required} />
  {/if}
  <button
    type="button"
    class="trigger"
    class:placeholder={showPlaceholder}
    {id}
    {disabled}
    bind:this={triggerEl}
    aria-haspopup="listbox"
    aria-controls={open ? listId : undefined}
    aria-expanded={open}
    aria-label={ariaLabel}
    onclick={toggle}
    onkeydown={onTriggerKey}
  >
    <span class="label">{displayLabel}</span>
    <svg class="chevron" viewBox="0 0 12 12" aria-hidden="true">
      <path fill="currentColor" d="M2.5 4.5l3.5 3.5 3.5-3.5" />
    </svg>
  </button>

  {#if open}
    <div class="menu" style={menuStyle}>
    {#if searchLabel}
      <SearchField asForm={false} value={searchQuery} placeholder={searchLabel} bind:inputEl={searchInput}
        onkeydown={onSearchKey} oninput={(query) => { searchQuery = query; onsearch?.(query); }} />
      {#if searchMessage}<p class="menu-status" role="status">{searchMessage}</p>{/if}
    {/if}
    <ul
      class="menu-options"
      role="listbox"
      id={listId}
      tabindex="-1"
      aria-label={ariaLabel}
      aria-activedescendant={activeOptionId}
      bind:this={listEl}
      onkeydown={onListKey}
    >
      {#each options as opt, i (opt.value + ":" + i)}
        <li role="presentation">
          <button
            type="button"
            class="option"
            class:selected={opt.value === value}
            class:highlight={i === highlight}
            class:disabled={opt.disabled}
            role="option"
            id={`${selectId}-option-${i}`}
            tabindex="-1"
            data-index={i}
            aria-selected={opt.value === value}
            disabled={opt.disabled}
            onmouseenter={() => {
              if (!opt.disabled) highlight = i;
            }}
            onmousedown={(event) => event.preventDefault()}
            onclick={() => pick(opt)}
          >
            <span class="option-label">{opt.label}</span>
            {#if opt.value === value}
              <svg
                class="check"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z"
                  clip-rule="evenodd"
                />
              </svg>
            {/if}
          </button>
        </li>
      {/each}
    </ul>
    </div>
  {/if}
</div>

<style>
  .select.fit { inline-size: fit-content; max-inline-size: 100%; }
  .select {
    position: relative;
    display: block;
    width: 100%;
    min-width: 0;
  }
  .select.disabled {
    opacity: 0.55;
    pointer-events: none;
  }

  .trigger {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: var(--touch);
    padding: 0 36px 0 14px;
    border: 1px solid var(--input-border, var(--line));
    border-radius: var(--radius-lg);
    background: var(--input-bg);
    color: var(--text);
    font-size: 15px;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    transition:
      background var(--duration-fast) ease,
      box-shadow var(--duration-fast) ease,
      border-color var(--duration-fast) ease;
  }
  .trigger.placeholder {
    color: var(--muted);
    font-weight: 400;
  }
  .trigger:hover {
    background: var(--fill-strong);
  }
  .trigger:focus-visible {
    outline: none;
    border-color: var(--bc-focus);
    box-shadow: 0 0 0 3px var(--input-focus-glow);
  }
  .open .trigger {
    background: var(--fill-strong);
    border-color: color-mix(in srgb, var(--accent) 35%, transparent);
  }
  .label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .chevron {
    position: absolute;
    right: 14px;
    top: 50%;
    width: 12px;
    height: 12px;
    transform: translateY(-50%);
    color: var(--muted);
    pointer-events: none;
    transition:
      transform var(--duration-fast) ease,
      color var(--duration-fast) ease;
  }
  .open .chevron {
    transform: translateY(-50%) rotate(180deg);
    color: var(--accent);
  }

  .menu {
    position: fixed;
    z-index: 80;
    margin: 0;
    padding: 6px;
    list-style: none;
    overflow-x: hidden;
    overflow-y: auto;
    background: var(--bg-card);
    color: var(--text);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    outline: none;
    -webkit-overflow-scrolling: touch;
  }

  .menu-options { list-style: none; margin: 0; padding: 0; outline: none; }
  .menu-status { margin: 0; padding: 8px; color: var(--muted); font-size: 13px; }
  .option {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: var(--touch);
    padding: 0 12px;
    border: 0;
    border-radius: var(--radius-md);
    background: transparent;
    color: var(--text);
    font-size: 14px;
    font-weight: 500;
    text-align: left;
    cursor: pointer;
    transition:
      background var(--duration-fast) ease,
      color var(--duration-fast) ease;
  }
  .option-label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .option.highlight,
  .option:hover {
    background: var(--input-bg);
  }
  .option.selected {
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 12%, transparent);
  }
  .option.selected.highlight,
  .option.selected:hover {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
  }
  .option.disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .check {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    color: var(--accent);
  }
</style>
