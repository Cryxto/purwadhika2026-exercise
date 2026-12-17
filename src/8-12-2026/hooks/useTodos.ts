import { useRef, useState } from "react";
import type { TodoItem } from "../contracts/todo";
import { initialTodos } from "../data/todos";

export function useTodos() {
  const [todos, setTodos] = useState<readonly TodoItem[]>(initialTodos);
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

  return { todos, addTodo, toggleTodo, editTodo, removeTodo, clearCompleted };
}
