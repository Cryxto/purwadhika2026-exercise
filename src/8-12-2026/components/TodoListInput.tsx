import type { TodoItem } from "../contracts/todo";
import { TodoInput } from "./TodoInput";

export function TodoListInput({ todos }: { readonly todos: readonly TodoItem[] }) {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoInput todo={todo} key={todo.id} />
      ))}
    </ul>
  );
}
