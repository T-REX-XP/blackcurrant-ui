export type Theme = "light" | "dark";
export const THEME_KEY = "blackcurrant-theme";
export function readTheme(): Theme {
  try { const stored=localStorage.getItem(THEME_KEY)??localStorage.getItem("bb-world-theme");if(stored==="light"||stored==="dark")return stored; } catch {}
  return typeof matchMedia==="function"&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
}
export function applyTheme(theme:Theme):void {
  document.documentElement.dataset.theme=theme;
  const meta=document.querySelector('meta[name="theme-color"]:not([media])');
  if(meta)meta.setAttribute("content",theme==="dark"?"#14111d":"#f7f7fa");
  try{localStorage.setItem(THEME_KEY,theme)}catch{}
}
export function toggleTheme(current:Theme):Theme {const next=current==="dark"?"light":"dark";applyTheme(next);return next;}
