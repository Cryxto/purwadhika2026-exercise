import { TodoFooter } from "./TodoFooter";
import { TodoListInput } from "./TodoListInput";

export function TodoCard() {
  return (
    <section
      aria-label="Todo list"
      className="mt-4 overflow-hidden rounded-[5px] bg-card shadow-card md:mt-6"
    >
      <TodoListInput />
      <TodoFooter />
    </section>
  );
}
