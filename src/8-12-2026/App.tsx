import { TodoPage } from "./components/TodoPage";
import { useTodos } from "./hooks/useTodos";

// https://www.figma.com/design/CxBIpLb2atLLuILkIrtrwb/todo-app?node-id=0-1&p=f

// Insight
// https://play.tailwindcss.com/T5zcKz4Abu
// https://play.tailwindcss.com/XjiqLt4dSm

export function App() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos();

  return (
    <TodoPage
      theme="light"
      todos={todos}
      filter="all"
      onAdd={addTodo}
      onToggle={toggleTodo}
      onDelete={removeTodo}
    />
  );
}
