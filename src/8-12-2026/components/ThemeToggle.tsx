import { useTheme } from "../context/ThemeContext";
import { IconMoon, IconSun } from "./icons";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleTheme}
      className="cursor-pointer text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      {dark ? <IconSun className="size-5 md:size-6.5" /> : <IconMoon className="size-5 md:size-6.5" />}
    </button>
  );
}
