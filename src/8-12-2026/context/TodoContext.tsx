import { createContext, use, useReducer, type Dispatch, type ReactNode } from "react";
import {
  initialTodoState,
  todoReducer,
  type TodoAction,
  type TodoState,
} from "../reducers/todoReducer";

// Two contexts: components that only dispatch (the form, the delete button) don't re-render
// when the state changes, because the dispatch function never changes.
const TodoStateContext = createContext<TodoState | null>(null);
const TodoDispatchContext = createContext<Dispatch<TodoAction> | null>(null);

export function TodoProvider({ children }: { readonly children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);

  return (
    <TodoStateContext value={state}>
      <TodoDispatchContext value={dispatch}>{children}</TodoDispatchContext>
    </TodoStateContext>
  );
}

export function useTodoState(): TodoState {
  const state = use(TodoStateContext);
  if (state === null) throw new Error("useTodoState must be used inside <TodoProvider>");
  return state;
}

export function useTodoDispatch(): Dispatch<TodoAction> {
  const dispatch = use(TodoDispatchContext);
  if (dispatch === null) throw new Error("useTodoDispatch must be used inside <TodoProvider>");
  return dispatch;
}
