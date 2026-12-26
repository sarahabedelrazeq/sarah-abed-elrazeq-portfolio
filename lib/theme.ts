export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/** Browser toolbar colour per theme; mirrors --paper in globals.css. */
export const THEME_COLORS: Record<Theme, string> = {
  light: "#f1f1f1",
  dark: "#0a0a0a",
};

/**
 * Runs inline before first paint, so the right theme shows without a flash.
 * A saved choice wins; otherwise the system setting decides.
 */
export const themeInitScript = `(function(){var t=null;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t})()`;
