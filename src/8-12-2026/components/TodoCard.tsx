import type { TodoFilter, TodoItem } from "../contracts/todo";
import { TodoFooter } from "./TodoFooter";
import { TodoListInput } from "./TodoListInput";

type Props = {
  readonly todos: readonly TodoItem[];
  readonly filter: TodoFilter;
  readonly onToggle: (id: string) => void;
  readonly onEdit: (id: string, text: string) => void;
  readonly onDelete: (id: string) => void;
};

export function TodoCard({ todos, filter, onToggle, onEdit, onDelete }: Props) {
  const itemsLeft = todos.filter((todo) => todo.status === "active").length;

  return (
    <section
      aria-label="Todo list"
      className="mt-4 overflow-hidden rounded-[5px] bg-card shadow-card md:mt-6"
    >
      <TodoListInput todos={todos} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      <TodoFooter itemsLeft={itemsLeft} filter={filter} />
    </section>
  );
}
