import { useState, type SubmitEvent } from "react";
import { useTodoDispatch } from "../context/TodoContext";

export function TodoForm() {
  const dispatch = useTodoDispatch();
  const [text, setText] = useState("");

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (text.trim() === "") return;
    dispatch({ type: "add", text });
    setText("");
  };

  return (
    <form
      aria-label="Add a todo"
      onSubmit={handleSubmit}
      className="flex h-12 items-center gap-3 rounded-[5px] bg-card px-5 shadow-card focus-within:ring-2 focus-within:ring-accent/50 md:h-16 md:gap-6 md:px-6"
    >
      <span className="size-5 shrink-0 rounded-full border border-line md:size-6" aria-hidden="true" />
      <input
        type="text"
        name="todo-add"
        id="todo-add"
        aria-label="New todo"
        placeholder="Create a new todo..."
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="min-w-0 flex-1 bg-transparent text-xs tracking-[-0.17px] text-ink outline-none placeholder:text-muted md:text-lg md:tracking-[-0.25px]"
      />
    </form>
  );
}
