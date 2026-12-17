import { createContext, use, useState, type ReactNode } from "react";
import type { TodoTheme } from "../contracts/todo";

type ThemeValue = { readonly theme: TodoTheme; readonly toggleTheme: () => void };

const ThemeContext = createContext<ThemeValue | null>(null);

const storageKey = "todo-theme";

function systemTheme(): TodoTheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// A saved choice wins. localStorage can throw (blocked storage, private mode) and holds whatever
// was last written, so anything but exactly "light" or "dark" counts as no choice yet and the
// system preference decides.
function readInitialTheme(): TodoTheme {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Fall through to the system preference.
  }
  return systemTheme();
}

// Only an explicit toggle is saved, so a visitor who never chose keeps following their system.
function storeTheme(theme: TodoTheme) {
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // Not persisting is fine; the toggle still works for this visit.
  }
}

export function ThemeProvider({ children }: { readonly children: ReactNode }) {
  const [theme, setTheme] = useState<TodoTheme>(readInitialTheme);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    storeTheme(next);
  };

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export function useTheme(): ThemeValue {
  const value = use(ThemeContext);
  if (value === null) throw new Error("useTheme must be used inside <ThemeProvider>");
  return value;
}
