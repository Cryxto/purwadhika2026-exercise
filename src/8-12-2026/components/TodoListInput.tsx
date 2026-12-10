import type { TodoItem } from "../contracts/todo";
import { TodoInput } from "./TodoInput";

export function TodoListInput({todos}: {todos : Array<TodoItem>}) {
  return todos.map((val, i) => <TodoInput todo={val} key={i} />);
}
