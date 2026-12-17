import { TodoPage } from "./components/TodoPage";
import { useTodos } from "./hooks/useTodos";

// https://www.figma.com/design/CxBIpLb2atLLuILkIrtrwb/todo-app?node-id=0-1&p=f

// Insight
// https://play.tailwindcss.com/T5zcKz4Abu
// https://play.tailwindcss.com/XjiqLt4dSm

export function App() {
  const {
    todos,
    itemsLeft,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
    clearCompleted,
  } = useTodos();

  return (
    <TodoPage
      theme="light"
      todos={todos}
      filter={filter}
      itemsLeft={itemsLeft}
      onAdd={addTodo}
      onToggle={toggleTodo}
      onEdit={editTodo}
      onDelete={removeTodo}
      onFilterChange={setFilter}
      onClearCompleted={clearCompleted}
    />
  );
}
