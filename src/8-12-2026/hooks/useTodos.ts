import { useRef, useState } from "react";
import type { TodoFilter, TodoItem } from "../contracts/todo";
import { initialTodos } from "../data/todos";

export function useTodos() {
  const [todos, setTodos] = useState<readonly TodoItem[]>(initialTodos);
  const [filter, setFilter] = useState<TodoFilter>("all");
  // Ids only need to be unique; a counter works on any origin (crypto.randomUUID needs https).
  const nextId = useRef(initialTodos.length + 1);

  // Create
  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (trimmed === "") return;
    const id = String(nextId.current++);
    setTodos((current) => [...current, { id, text: trimmed, status: "active" }]);
  };

  // Update: flip active <-> complete
  const toggleTodo = (id: string) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id
          ? { ...todo, status: todo.status === "complete" ? "active" : "complete" }
          : todo,
      ),
    );
  };

  // Update: change the text; an emptied text removes the todo
  const editTodo = (id: string, text: string) => {
    const trimmed = text.trim();
    setTodos((current) =>
      trimmed === ""
        ? current.filter((todo) => todo.id !== id)
        : current.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo)),
    );
  };

  // Delete
  const removeTodo = (id: string) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((current) => current.filter((todo) => todo.status !== "complete"));
  };

  // Read: what the list shows, and the count that ignores the filter
  const visibleTodos = todos.filter((todo) =>
    filter === "all" ? true : filter === "active" ? todo.status === "active" : todo.status === "complete",
  );
  const itemsLeft = todos.filter((todo) => todo.status === "active").length;

  return {
    todos: visibleTodos,
    itemsLeft,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
    clearCompleted,
  };
}
