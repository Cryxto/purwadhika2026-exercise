import { TodoPage } from "./components/TodoPage";
import type { TodoItem } from "./contracts/todo";

// https://www.figma.com/design/CxBIpLb2atLLuILkIrtrwb/todo-app?node-id=0-1&p=f

// Insight
// https://play.tailwindcss.com/T5zcKz4Abu
// https://play.tailwindcss.com/XjiqLt4dSm

const todos: TodoItem[] = [
  { id: "1", status: "complete", text: "Complete online JavaScript course" },
  { id: "2", status: "active", text: "Jog around the park 3x" },
  { id: "3", status: "active", text: "10 minutes meditation" },
  { id: "4", status: "active", text: "Read for 1 hour" },
  { id: "5", status: "active", text: "Pick up groceries" },
  { id: "6", status: "active", text: "Complete Todo App on Frontend Mentor" },
];

export function App() {
  return <TodoPage theme="light" todos={todos} filter="all" />;
}
