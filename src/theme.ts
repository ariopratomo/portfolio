export type Theme = "light" | "dark";

export const themeStorageKey = "portfolio-theme";

export function readTheme(): Theme {
  try {
    return localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}
