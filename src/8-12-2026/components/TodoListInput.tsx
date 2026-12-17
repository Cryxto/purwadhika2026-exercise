import type { TodoItem } from "../contracts/todo";
import { TodoInput } from "./TodoInput";

type Props = {
  readonly todos: readonly TodoItem[];
  readonly onToggle: (id: string) => void;
  readonly onEdit: (id: string, text: string) => void;
  readonly onDelete: (id: string) => void;
};

export function TodoListInput({ todos, onToggle, onEdit, onDelete }: Props) {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoInput
          todo={todo}
          key={todo.id}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
