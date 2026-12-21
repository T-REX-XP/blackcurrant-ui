<script lang="ts">
  const paths = {
    sparkles: "M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2ZM20 16v6m-3-3h6",
    previous: "M19 12H5m7-7-7 7 7 7",
    alert: "M12 8v5m0 3h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    info: "M12 11v6m0-10v1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    edit: "m15 4 5 5M4 20l5-1L21 7l-5-5L4 14z",
    open: "M5 12h14m-5-5 5 5-5 5",
    external: "M13 4h7v7m0-7-9 9m7 0v7H4V6h7",
    view: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
    trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
    copy: "M8 8h12v12H8zM16 8V4H4v12h4",
    tag: "M3 4h8l10 10-7 7L3 10zM7.5 7.5h.01",
    check: "m5 12 4 4 10-10",
    checkAll: "m2 12 4 4L16 6m-5 10 10-10",
    close: "m6 6 12 12M6 18 18 6",
    refresh: "M20 3v5h-5M4 21v-5h5M4 11a8 8 0 0 1 14-5l2 2M20 13a8 8 0 0 1-14 5l-2-2",
    upload: "M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4",
    plus: "M12 5v14M5 12h14",
    filter: "M3 5h18l-7 8v5l-4 2v-7L3 5Z",
    search: "M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm5 11 5 5",
    dashboard: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    layers: "m12 3 10 5-10 5L2 8zm-9 10 9 5 9-5M3 18l9 5 9-5",
    key: "M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm3 7 9 9m-3-3 3-3m-6 0 2-2",
    settings: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0-7v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z",
    audit: "M5 4h14v16H5zM8 8h8m-8 4h8m-8 4h5",
    read: "m3 10 9-6 9 6v10H3V10Zm0 0 9 6 9-6",
    unread: "M3 5h18v14H3zM3 6l9 7 9-7",
    history: "M3 11a9 9 0 1 1 2.5 7M3 4v7h7m2-4v5l3 2",
    code: "m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18",
    image: "M3 4h18v16H3zM3 16l6-6 5 5 3-3 4 4m-5-8h.01",
    comment: "M4 4h16v12h-9l-5 4v-4H4zM8 9h8m-8 3h5",
    revoke: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM6 6l12 12",
  };
  let { name, size = 16 }: { name: keyof typeof paths; size?: 16 | 20 | 24 | 32 } = $props();
</script>

<svg class="bc-grid-action-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d={paths[name]} />
</svg>
