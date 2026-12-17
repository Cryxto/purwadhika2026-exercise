import { useTodoState } from "../context/TodoContext";
import { selectVisibleTodos } from "../reducers/todoReducer";
import { TodoInput } from "./TodoInput";

export function TodoListInput() {
  const todos = selectVisibleTodos(useTodoState());

  return (
    <ul>
      {todos.map((todo) => (
        <TodoInput todo={todo} key={todo.id} />
      ))}
    </ul>
  );
}
