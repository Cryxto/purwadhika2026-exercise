import type { TodoFilter, TodoItem } from "../contracts/todo";
import { TodoFooter } from "./TodoFooter";
import { TodoListInput } from "./TodoListInput";

type Props = { readonly todos: readonly TodoItem[]; readonly filter: TodoFilter };

export function TodoCard({ todos, filter }: Props) {
  const itemsLeft = todos.filter((todo) => todo.status === "active").length;

  return (
    <section
      aria-label="Todo list"
      className="mt-4 overflow-hidden rounded-[5px] bg-card shadow-card md:mt-6"
    >
      <TodoListInput todos={todos} />
      <TodoFooter itemsLeft={itemsLeft} filter={filter} />
    </section>
  );
}
