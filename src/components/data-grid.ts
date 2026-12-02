export type DataGridSortDirection = "asc" | "desc";

export type DataGridSort = {
  columnId: string;
  direction: DataGridSortDirection;
};

export type DataGridColumnDef = {
  id: string;
  header: string;
  /** Dot-free field name on each row object used for display, filter, and sort. */
  field?: string;
  sortable?: boolean;
  /** Defaults to true when `field` is set. */
  filterable?: boolean;
  align?: "start" | "end";
};

export type DataGridPipelineOptions<T extends Record<string, unknown>> = {
  rows: T[];
  columns: DataGridColumnDef[];
  filter?: string;
  sort?: DataGridSort | null;
  page?: number;
  pageSize?: number;
  pagingEnabled?: boolean;
};

export type DataGridPipelineResult<T> = {
  filteredCount: number;
  pageCount: number;
  page: number;
  pageSize: number;
  rows: T[];
};

function cellString(row: Record<string, unknown>, field: string | undefined): string {
  if (!field) return "";
  const value = row[field];
  if (value == null) return "";
  return String(value);
}

export function filterRows<T extends Record<string, unknown>>(
  rows: T[],
  columns: DataGridColumnDef[],
  filter: string
): T[] {
  const q = filter.trim().toLowerCase();
  if (!q) return rows;
  const fields = columns
    .filter((c) => (c.filterable ?? Boolean(c.field)) && c.field)
    .map((c) => c.field as string);
  if (!fields.length) return rows;
  return rows.filter((row) => fields.some((f) => cellString(row, f).toLowerCase().includes(q)));
}

export function sortRows<T extends Record<string, unknown>>(
  rows: T[],
  columns: DataGridColumnDef[],
  sort: DataGridSort | null | undefined
): T[] {
  if (!sort) return rows;
  const col = columns.find((c) => c.id === sort.columnId);
  if (!col?.sortable || !col.field) return rows;
  const field = col.field;
  const dir = sort.direction === "desc" ? -1 : 1;
  return [...rows].sort((a, b) => {
    const rawA=a[field],rawB=b[field];
    if(typeof rawA==="number"&&typeof rawB==="number") return (rawA-rawB)*dir;
    const av = cellString(a, field).toLowerCase();
    const bv = cellString(b, field).toLowerCase();
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function pageRows<T>(
  rows: T[],
  page: number,
  pageSize: number,
  pagingEnabled = true
): { rows: T[]; page: number; pageCount: number; pageSize: number } {
  if (!pagingEnabled || pageSize <= 0) {
    return { rows, page: 1, pageCount: 1, pageSize: rows.length || pageSize };
  }
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(Math.max(1, page), pageCount);
  const start = (safePage - 1) * pageSize;
  return {
    rows: rows.slice(start, start + pageSize),
    page: safePage,
    pageCount,
    pageSize
  };
}

/** filter → sort → page */
export function runDataGridPipeline<T extends Record<string, unknown>>(
  options: DataGridPipelineOptions<T>
): DataGridPipelineResult<T> {
  const filtered = filterRows(options.rows, options.columns, options.filter ?? "");
  const sorted = sortRows(filtered, options.columns, options.sort);
  const pagingEnabled = options.pagingEnabled !== false;
  const pageSize = options.pageSize ?? 10;
  const paged = pageRows(sorted, options.page ?? 1, pageSize, pagingEnabled);
  return {
    filteredCount: filtered.length,
    pageCount: paged.pageCount,
    page: paged.page,
    pageSize: paged.pageSize,
    rows: paged.rows
  };
}

export function toggleSort(
  current: DataGridSort | null | undefined,
  columnId: string
): DataGridSort {
  if (current?.columnId === columnId) {
    return {
      columnId,
      direction: current.direction === "asc" ? "desc" : "asc"
    };
  }
  return { columnId, direction: "asc" };
}
