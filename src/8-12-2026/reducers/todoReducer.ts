import type { TodoFilter, TodoItem } from "../contracts/todo";
import { initialTodos } from "../data/todos";

export type TodoState = {
  readonly todos: readonly TodoItem[];
  readonly filter: TodoFilter;
  // Kept in state, not a ref, so the reducer stays pure (StrictMode runs reducers twice).
  readonly nextId: number;
};

export type TodoAction =
  | { readonly type: "add"; readonly text: string }
  | { readonly type: "toggle"; readonly id: string }
  | { readonly type: "edit"; readonly id: string; readonly text: string }
  | { readonly type: "remove"; readonly id: string }
  | { readonly type: "clearCompleted" }
  | { readonly type: "setFilter"; readonly filter: TodoFilter };

export const initialTodoState: TodoState = {
  todos: initialTodos,
  filter: "all",
  nextId: initialTodos.length + 1,
};

export function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    // Create
    case "add": {
      const text = action.text.trim();
      if (text === "") return state;
      return {
        ...state,
        todos: [...state.todos, { id: String(state.nextId), text, status: "active" }],
        nextId: state.nextId + 1,
      };
    }

    // Update: flip active <-> complete
    case "toggle":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.id
            ? { ...todo, status: todo.status === "complete" ? "active" : "complete" }
            : todo,
        ),
      };

    // Update: change the text; an emptied text removes the todo
    case "edit": {
      const text = action.text.trim();
      return {
        ...state,
        todos:
          text === ""
            ? state.todos.filter((todo) => todo.id !== action.id)
            : state.todos.map((todo) => (todo.id === action.id ? { ...todo, text } : todo)),
      };
    }

    // Delete
    case "remove":
      return { ...state, todos: state.todos.filter((todo) => todo.id !== action.id) };

    case "clearCompleted":
      return { ...state, todos: state.todos.filter((todo) => todo.status !== "complete") };

    case "setFilter":
      return { ...state, filter: action.filter };
  }
}

// Read: what the list shows, and the count that ignores the filter
export function selectVisibleTodos(state: TodoState): readonly TodoItem[] {
  switch (state.filter) {
    case "all":
      return state.todos;
    case "active":
      return state.todos.filter((todo) => todo.status === "active");
    case "completed":
      return state.todos.filter((todo) => todo.status === "complete");
  }
}

export function selectItemsLeft(state: TodoState): number {
  return state.todos.filter((todo) => todo.status === "active").length;
}
