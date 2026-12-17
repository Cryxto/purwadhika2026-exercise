import type { TodoFilter, TodoItem } from "../contracts/todo";
import { TodoFooter } from "./TodoFooter";
import { TodoListInput } from "./TodoListInput";

type Props = {
  readonly todos: readonly TodoItem[];
  readonly filter: TodoFilter;
  readonly itemsLeft: number;
  readonly onToggle: (id: string) => void;
  readonly onEdit: (id: string, text: string) => void;
  readonly onDelete: (id: string) => void;
  readonly onFilterChange: (filter: TodoFilter) => void;
  readonly onClearCompleted: () => void;
};

export function TodoCard({
  todos,
  filter,
  itemsLeft,
  onToggle,
  onEdit,
  onDelete,
  onFilterChange,
  onClearCompleted,
}: Props) {
  return (
    <section
      aria-label="Todo list"
      className="mt-4 overflow-hidden rounded-[5px] bg-card shadow-card md:mt-6"
    >
      <TodoListInput todos={todos} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      <TodoFooter
        itemsLeft={itemsLeft}
        filter={filter}
        onFilterChange={onFilterChange}
        onClearCompleted={onClearCompleted}
      />
    </section>
  );
}
