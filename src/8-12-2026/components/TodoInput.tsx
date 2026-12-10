import type { TodoItem } from "../contracts/todo";

export function TodoInput({ todo }: { todo: TodoItem }) {
  return (
    <>
      <input type="checkbox" name="todo" id={todo.id}>
        {todo.text}
      </input>
    </>
  );
}
