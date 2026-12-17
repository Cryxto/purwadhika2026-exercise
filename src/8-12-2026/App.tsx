import { TodoPage } from "./components/TodoPage";
import { ThemeProvider } from "./context/ThemeContext";
import { TodoProvider } from "./context/TodoContext";

// https://www.figma.com/design/CxBIpLb2atLLuILkIrtrwb/todo-app?node-id=0-1&p=f

// Insight
// https://play.tailwindcss.com/T5zcKz4Abu
// https://play.tailwindcss.com/XjiqLt4dSm

export function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <TodoPage />
      </TodoProvider>
    </ThemeProvider>
  );
}
