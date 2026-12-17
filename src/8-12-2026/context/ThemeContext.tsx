import { createContext, use, useEffect, useState, type ReactNode } from "react";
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

export function ThemeProvider({ children }: { readonly children: ReactNode }) {
  const [theme, setTheme] = useState<TodoTheme>(readStoredTheme);
  const toggleTheme = () => setTheme((current) => (current === "light" ? "dark" : "light"));

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // Not persisting is fine; the toggle still works for this visit.
    }
  }, [theme]);

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export function useTheme(): ThemeValue {
  const value = use(ThemeContext);
  if (value === null) throw new Error("useTheme must be used inside <ThemeProvider>");
  return value;
}
