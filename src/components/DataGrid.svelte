<script lang="ts">
  import type { ComponentProps, Snippet } from "svelte";
  import GridActionIcon from "./GridActionIcon.svelte";
  import NewTabIcon from "./NewTabIcon.svelte";
  import EmptyState from "./EmptyState.svelte";
  import GridToolbar from "./GridToolbar.svelte";
  import Card from "./Card.svelte";
  import Skeleton from "./Skeleton.svelte";
  import {
    runDataGridPipeline,
    toggleSort,
    type DataGridColumnDef,
    type DataGridSort,
  } from "./data-grid.ts";

  type Row = Record<string, unknown> & { id?: string };

  type ToolbarAction = {
    id: string;
    label: string;
    icon?: ComponentProps<typeof GridActionIcon>["name"];
    disabled?: boolean;
    onaction: () => void;
  };

  type RowAction = {
    id: string;
    label: string;
    icon?: ComponentProps<typeof GridActionIcon>["name"];
    variant?: "ghost" | "danger" | "positive" | "destructive";
    onaction?: (row: Row) => void;
    href?: (row: Row) => string | undefined;
    target?: "_blank" | "_self";
    visible?: (row: Row) => boolean;
    disabled?: boolean;
    disabledReason?: (row: Row) => string | undefined;
  };

  type Props = {
    translate?: (source: string) => string;
    headers?: string[];
    children?: Snippet;
    columns?: DataGridColumnDef[];
    rows?: Row[];
    rowKey?: string;
    loading?: boolean;
    empty?: Snippet;
    noResults?: Snippet;
    emptyTitle?: string;
    emptyBody?: string;
    noResultsTitle?: string;
    filterEnabled?: boolean;
    filterPlaceholder?: string;
    pagingEnabled?: boolean;
    pageSize?: number;
    filter?: string;
    sort?: DataGridSort | null;
    /** Disable local row sorting when a server owns the order; headers still emit changes. */
    sortingEnabled?: boolean;
    page?: number;
    /** Filtered count when rows is already a server-paged window. */
    externalTotal?: number;
    pagingDisabled?: boolean;
    presentation?: "table" | "list" | "tiles";
    record?: Snippet<[Row, Snippet]>;
    groupBy?: (row: Row) => string;
    failure?: Snippet;
    toolbarActions?: ToolbarAction[];
    rowActions?: RowAction[];
    loadingCell?: Snippet<[DataGridColumnDef]>;
    cell?: Snippet<[Row, DataGridColumnDef, Snippet]>;
    linkHref?: (row: Row) => string | undefined;
    linkColumnId?: string;
    onOpenRecord?: (row: Row) => void;
    recordOpenDisabled?: boolean;
    onfilterchange?: (value: string) => void;
    onsortchange?: (sort: DataGridSort) => void;
    onpagechange?: (page: number) => void;
    /** Optional controlled selection; existing grids remain non-selectable. */
    selectable?: boolean;
    selectedIds?: ReadonlySet<string>;
    selectionDisabled?: boolean;
    selectionLabel?: (row: Row) => string;
    onselectrow?: (id: string, checked: boolean) => void;
    /** IDs are limited to the rendered page, after filtering and sorting. */
    onselectpage?: (ids: string[], checked: boolean) => void;
  };

  let {
    translate = (source: string) => source,
    headers,
    children,
    cell,
    loadingCell,
    columns = [],
    rows = [],
    rowKey = "id",
    loading = false,
    empty,
    noResults,
    emptyTitle = "No items",
    emptyBody = "Nothing to show yet.",
    noResultsTitle = "No matches",
    filterEnabled = true,
    filterPlaceholder = "Filter…",
    pagingEnabled = true,
    pageSize = 10,
    filter: filterProp,
    sort: sortProp,
    sortingEnabled = true,
    page: pageProp,
    externalTotal,
    pagingDisabled = false,
    presentation = "table",
    record,
    groupBy,
    failure,
    toolbarActions = [],
    rowActions = [],
    linkHref,
    linkColumnId,
    onOpenRecord,
    recordOpenDisabled = false,
    onfilterchange,
    onsortchange,
    onpagechange,
    selectable = false,
    selectedIds = new Set<string>(),
    selectionDisabled = false,
    selectionLabel = (row) => `${translate("Select")} ${row.name ?? row[rowKey] ?? translate("row")}`,
    onselectrow,
    onselectpage,
  }: Props = $props();

  let localFilter = $state("");
  let localSort = $state<DataGridSort | null>(null);
  let localPage = $state(1);

  const filterControlled = $derived(filterProp !== undefined);
  const sortControlled = $derived(sortProp !== undefined);
  const pageControlled = $derived(pageProp !== undefined);

  const filterValue = $derived(
    filterControlled ? (filterProp ?? "") : localFilter,
  );
  const sortValue = $derived(sortControlled ? (sortProp ?? null) : localSort);
  const pageValue = $derived(pageControlled ? (pageProp ?? 1) : localPage);

  const pipeline = $derived(
    externalTotal === undefined ? runDataGridPipeline({
      rows,
      columns,
      filter: filterValue,
      sort: sortingEnabled ? sortValue : null,
      page: pageValue,
      pageSize,
      pagingEnabled,
    }) : {
      rows,
      filteredCount: externalTotal,
      page: pageValue,
      pageSize,
      pageCount: pagingEnabled && pageSize > 0 ? Math.max(1, Math.ceil(externalTotal / pageSize)) : 1,
    },
  );

  function setFilter(value: string) {
    if (!filterControlled) localFilter = value;
    if (!pageControlled) localPage = 1;
    onfilterchange?.(value);
    if (!pageControlled) onpagechange?.(1);
  }

  function setSort(columnId: string) {
    const next = toggleSort(sortValue, columnId);
    if (!sortControlled) localSort = next;
    if (!pageControlled) localPage = 1;
    onsortchange?.(next);
  }

  function setPage(next: number) {
    if (!pageControlled) localPage = next;
    onpagechange?.(next);
  }

  function rowId(row: Row): string {
    const v = row[rowKey];
    return v == null ? "" : String(v);
  }

  function cellText(row: Row, field: string | undefined): string {
    if (!field) return "—";
    const v = row[field];
    if (v == null) return "—";
    const text = String(v).trim();
    return text || "—";
  }

  const linkCol = $derived(linkColumnId ?? columns.find((c) => c.field)?.id);
  const iconActions = $derived(rowActions.length > 0 && rowActions.every((action) => action.icon));
  const actionsTrack = $derived(iconActions
    ? ` minmax(max(5rem, calc(${rowActions.length} * var(--bc-grid-action-size) + ${rowActions.length - 1} * var(--bc-grid-action-gap))), max-content)`
    : rowActions.length ? " minmax(0, 1fr)" : "");
  const gridTemplate = $derived(
    `${selectable ? "var(--touch) " : ""}${columns.length ? `repeat(${columns.length}, minmax(0, 1fr))` : ""}${actionsTrack}`,
  );
  const skeletonRows = $derived(Math.min(pageSize, 6));
  const isCollection = $derived(presentation !== "table" && !!record);
  const groups = $derived.by(() => {
    if (!groupBy) return [];
    const items = new Map<string, Row[]>();
    for (const row of pipeline.rows) {
      const label = groupBy(row);
      const group = items.get(label);
      if (group) group.push(row);
      else items.set(label, [row]);
    }
    return [...items].sort(([first], [second]) => first.localeCompare(second));
  });
  const pageIds = $derived(pipeline.rows.map(rowId));
  const pageSelectedCount = $derived(
    pageIds.filter((id) => selectedIds.has(id)).length,
  );
  const pageSelected = $derived(
    pageIds.length > 0 && pageSelectedCount === pageIds.length,
  );
</script>

{#snippet collectionRows(records: Row[])}
  <ul class="collection" class:tiles={presentation === "tiles"} role="list">
    {#each records as row (rowId(row))}
      <li>
        {#snippet selection()}
          {#if selectable}
            <input type="checkbox" aria-label={selectionLabel(row)}
              checked={selectedIds.has(rowId(row))} disabled={selectionDisabled}
              onchange={(event) => onselectrow?.(rowId(row), event.currentTarget.checked)} />
          {/if}
        {/snippet}
        {@render record?.(row, selection)}
      </li>
    {/each}
  </ul>
{/snippet}

<section class="bc-grid" data-icon-actions={iconActions || undefined}>
  {#if headers}
    <div class="bc-grid-scroll">
      <table>
        <thead
          ><tr
            >{#each headers as heading}<th scope="col">{heading}</th>{/each}</tr
          ></thead
        ><tbody
          >{#if children}{@render children()}{/if}</tbody
        >
      </table>
    </div>
  {:else}
    {#if filterEnabled || toolbarActions.length}
      <GridToolbar search={filterEnabled} {translate} value={filterValue} placeholder={translate(filterPlaceholder)} oninput={setFilter}>
        {#if toolbarActions.length}
          <div class="toolbar-actions">
            {#each toolbarActions as action (action.id)}
              <button
                type="button"
                class="tb-action"
                class:bc-grid-action={action.icon}
                aria-label={action.label}
                title={action.icon ? action.label : undefined}
                disabled={action.disabled}
                onclick={() => action.onaction()}
              >
                {#if action.icon}<GridActionIcon name={action.icon} />{:else}{action.label}{/if}
              </button>
            {/each}
          </div>
        {/if}
      </GridToolbar>
    {/if}

    <span class="bc-grid-announcement" role="status">{#if !loading && filterValue.trim()}{pipeline.filteredCount} {translate(pipeline.filteredCount === 1 ? "matching record" : "matching records")}{/if}</span>

    {#if selectable && !loading && !failure && pageIds.length > 0}
      <label class="page-selection">
        <input
          type="checkbox"
          checked={pageSelected}
          indeterminate={pageSelectedCount > 0 && !pageSelected}
          disabled={selectionDisabled}
          onchange={(event) => {
            if (!selectionDisabled)
              onselectpage?.([...pageIds], event.currentTarget.checked);
          }}
        />
        {translate("Select this page")} ({pageIds.length}
        {pageIds.length === 1 ? translate("row") : translate("rows")})
      </label>
    {/if}

    {#if failure && !loading}
      {@render failure()}
    {:else if loading && isCollection}
      <div class="collection" class:tiles={presentation === "tiles"} role="status" aria-label={translate("Loading")}>
        {#each Array(skeletonRows) as _, index (index)}
          <Card label="" loading announceLoading={false}>
            {#snippet loadingContent()}
              <div class="collection-skeleton" aria-hidden="true">
                <Skeleton width="40px" height="40px" /><Skeleton width="65%" height="16px" />
                <Skeleton width="45%" height="14px" />
              </div>
            {/snippet}
          </Card>
        {/each}
      </div>
    {:else if loading}
      <div
        class="table skeleton-table"
        role="status"
        aria-label={translate("Loading")}
        style:--grid-cols={gridTemplate}
      >
        <div class="head" role="row">
          {#if selectable}<div class="th" role="columnheader">{translate("Select")}</div>{/if}
          {#each columns as col (col.id)}
            <div class="th" class:end={col.align === "end"} role="columnheader">
              {col.header}
            </div>
          {/each}
          {#if rowActions.length}
            <div class="th end" role="columnheader">{translate("Actions")}</div>
          {/if}
        </div>
        {#each Array(skeletonRows) as _, i (i)}
          <div class="row" role="row">
            {#if selectable}<div class="td selection-cell" role="cell">
                <Skeleton width="17px" height="17px" />
              </div>{/if}
            {#each columns as col (col.id)}
              <div
                class="td"
                class:end={col.align === "end"}
                class:primary-cell={col.id === linkCol}
                data-label={col.header}
                role="cell"
              >
                <span class="label">{col.header}</span>
                {#if loadingCell}{@render loadingCell(col)}
                {:else}<Skeleton width={col.align === "end" ? "3rem" : "70%"} height="14px" />{/if}
              </div>
            {/each}
            {#if rowActions.length}
              <div class="td actions" data-label={translate("Actions")} role="cell">
                <span class="label">{translate("Actions")}</span>
                {#if iconActions}
                  <div class="action-row">
                    {#each rowActions as action (action.id)}
                      <Skeleton width="var(--bc-grid-action-size)" height="var(--bc-grid-action-size)" radius="var(--bc-control-radius)" />
                    {/each}
                  </div>
                {:else}<Skeleton width="4.5rem" height="28px" />{/if}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    {:else if rows.length === 0}
      {#if empty}{@render empty()}{:else}<EmptyState title={translate(emptyTitle)} body={translate(emptyBody)} />{/if}
    {:else if pipeline.filteredCount === 0}
      {#if noResults}{@render noResults()}{:else}<EmptyState title={translate(noResultsTitle)} body={translate("Try a different filter.")} />{/if}
    {:else if isCollection}
      {#if groupBy}
        {#each groups as [name, records] (name)}
          <section class="collection-group" aria-label={name}>
            <h2>{name}</h2>
            {@render collectionRows(records)}
          </section>
        {/each}
      {:else}
        {@render collectionRows(pipeline.rows)}
      {/if}
    {:else}
      <div class="table" role="table" style:--grid-cols={gridTemplate}>
        <div class="head" role="row">
          {#if selectable}<div class="th" role="columnheader">{translate("Select")}</div>{/if}
          {#each columns as col (col.id)}
            {#if col.sortable}
              <button
                type="button"
                class="th sort"
                class:end={col.align === "end"}
                role="columnheader"
                aria-sort={sortValue?.columnId === col.id
                  ? sortValue.direction === "asc"
                    ? "ascending"
                    : "descending"
                  : "none"}
                onclick={() => setSort(col.id)}
              >
                {col.header}
                {#if sortValue?.columnId === col.id}
                  <span class="dir" aria-hidden="true"
                    >{sortValue.direction === "asc" ? "↑" : "↓"}</span
                  >
                {/if}
              </button>
            {:else}
              <div
                class="th"
                class:end={col.align === "end"}
                role="columnheader"
              >
                {col.header}
              </div>
            {/if}
          {/each}
          {#if rowActions.length}
            <div class="th end" role="columnheader">{translate("Actions")}</div>
          {/if}
        </div>
        {#each pipeline.rows as row (rowId(row))}
          <div
            class="row"
            class:selected={selectable && selectedIds.has(rowId(row))}
            role="row"
            aria-selected={selectable ? selectedIds.has(rowId(row)) : undefined}
          >
            {#if selectable}
              <div class="td selection-cell" role="cell">
                <label class="row-selection">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(rowId(row))}
                    disabled={selectionDisabled}
                    aria-label={selectionLabel(row)}
                    onchange={(event) => {
                      if (!selectionDisabled)
                        onselectrow?.(rowId(row), event.currentTarget.checked);
                    }}
                  />
                  <span class="label">{translate("Select")}</span>
                </label>
              </div>
            {/if}
            {#each columns as col (col.id)}
              {@const text = cellText(row, col.field)}
              {@const href =
                linkHref && col.id === linkCol ? linkHref(row) : undefined}
              <div
                class="td"
                class:end={col.align === "end"}
                class:primary-cell={col.id === linkCol}
                data-label={col.header}
                role="cell"
              >
                <span class="label">{col.header}</span>
                {#snippet defaultCell()}
                  {#if href}
                    <a class="bc-grid-record" {href}>{text}</a>
                  {:else if onOpenRecord && col.id === linkCol}
                    <button type="button" class="bc-grid-record bc-grid-record-action" disabled={recordOpenDisabled}
                      onclick={() => onOpenRecord?.(row)}>{text}</button>
                  {:else}
                    <span class="value" class:placeholder={text === "—"}>{text}</span>
                  {/if}
                {/snippet}
                {#if cell}{@render cell(row, col, defaultCell)}{:else}{@render defaultCell()}{/if}
              </div>
            {/each}
            {#if rowActions.length}
              <div class="td actions" data-label={translate("Actions")} role="cell">
                <span class="label">{translate("Actions")}</span>
                <div class="action-row">
                  {#each rowActions as action (action.id)}
                    {#if !action.visible || action.visible(row)}
                      {@const actionHref = action.href?.(row)}
                      {@const reason = action.disabledReason?.(row)}
                      {@const disabled = action.disabled || Boolean(reason)}
                      {@const label = reason ? `${action.label} — ${reason}` : action.target === "_blank" && actionHref && !disabled
                        ? `${action.label} ${translate("(opens in a new tab)")}`
                        : action.label}
                      {#if actionHref && !disabled}
                        <a
                          class={"row-" + (action.variant ?? "ghost")}
                          class:bc-grid-action={action.icon}
                          href={actionHref}
                          target={action.target}
                          aria-label={label}
                          title={action.icon ? label : undefined}
                          rel={action.target === "_blank"
                            ? "noopener noreferrer"
                            : undefined}
                          >{#if action.icon}<GridActionIcon name={action.icon} />
                          {:else}{action.label}{#if action.target === "_blank"}<NewTabIcon />{/if}{/if}</a
                        >
                      {:else}
                        <button
                          type="button"
                          class={"row-" + (action.variant ?? "ghost")}
                          class:bc-grid-action={action.icon}
                          aria-label={label}
                          title={action.icon ? label : undefined}
                          disabled={disabled}
                          onclick={() => action.onaction?.(row)}
                        >
                          {#if action.icon}<GridActionIcon name={action.icon} />{:else}{action.label}{/if}
                        </button>
                      {/if}
                    {/if}
                  {/each}
                </div>
              </div>
            {/if}
          </div>
        {/each}
      </div>

    {/if}

    {#if !loading && !failure && pagingEnabled && pipeline.pageCount > 1}
        <nav class="pager" aria-label={translate("Pagination")}>
          <button
            type="button"
            class="page-btn"
            aria-label={translate("Previous")} title={translate("Previous")}
            disabled={pagingDisabled || pipeline.page <= 1}
            onclick={() => setPage(pipeline.page - 1)}
          >
            <GridActionIcon name="previous" />
          </button>
          <span class="page-meta"
            >{translate("Page")} {pipeline.page} {translate("of")} {pipeline.pageCount}</span
          >
          <button
            type="button"
            class="page-btn"
            aria-label={translate("Next")} title={translate("Next")}
            disabled={pagingDisabled || pipeline.page >= pipeline.pageCount}
            onclick={() => setPage(pipeline.page + 1)}
          >
            <GridActionIcon name="open" />
          </button>
        </nav>
    {/if}
  {/if}
</section>

<style>
  .collection { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; list-style: none; margin: 0; padding: 0; }
  .collection.tiles { grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); }
  .collection li { min-inline-size: 0; display: grid; }
  .collection-group + .collection-group { margin-block-start: 16px; }
  .collection-group h2 { font-size: 1rem; margin-block: 0 8px; }
  .collection-skeleton { display: grid; gap: 12px; padding: 16px; min-block-size: 142px; }
</style>
