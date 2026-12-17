import { createContext, use, useState, type ReactNode } from "react";
import type { TodoTheme } from "../contracts/todo";

type ThemeValue = { readonly theme: TodoTheme; readonly toggleTheme: () => void };

const ThemeContext = createContext<ThemeValue | null>(null);

const storageKey = "todo-theme";

// localStorage can throw (blocked storage, private mode), and holds whatever was last written,
// so fall back to light unless it is exactly a known theme.
function readStoredTheme(): TodoTheme {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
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
  const [theme, setTheme] = useState<TodoTheme>(readStoredTheme);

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
