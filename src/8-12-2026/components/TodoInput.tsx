import { useRef, useState } from "react";
import type { TodoItem } from "../contracts/todo";
import { IconCheck, IconCross } from "./icons";

type Props = {
  readonly todo: TodoItem;
  readonly onToggle: (id: string) => void;
  readonly onEdit: (id: string, text: string) => void;
  readonly onDelete: (id: string) => void;
};

export function TodoInput({ todo, onToggle, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  // Escape unmounts the field, which can still fire a blur; this stops that blur from saving.
  const cancelled = useRef(false);

  const startEditing = () => {
    cancelled.current = false;
    setDraft(todo.text);
    setEditing(true);
  };

  const finishEditing = () => {
    setEditing(false);
    if (!cancelled.current) onEdit(todo.id, draft);
  };

  return (
    <li className="group/item flex h-13 items-center border-b border-line px-5 md:h-16 md:px-6">
      <label className="group/row flex min-w-0 flex-1 cursor-pointer items-center gap-3 md:gap-6">
        <input
          type="checkbox"
          name="todo"
          id={todo.id}
          checked={todo.status === "complete"}
          onChange={() => onToggle(todo.id)}
          className="peer sr-only"
        />
        <span className="grid size-5 shrink-0 place-items-center rounded-full border border-line group-hover/row:border-check-to peer-focus-visible:ring-2 peer-focus-visible:ring-accent group-has-checked/row:border-transparent group-has-checked/row:bg-linear-to-br group-has-checked/row:from-check-from group-has-checked/row:to-check-to md:size-6">
          <IconCheck className="hidden size-3 text-white group-has-checked/row:block md:size-3.5" />
        </span>
        {editing ? (
          <input
            type="text"
            aria-label={`Edit ${todo.text}`}
            value={draft}
            autoFocus
            onChange={(event) => setDraft(event.target.value)}
            onBlur={finishEditing}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.currentTarget.blur();
              } else if (event.key === "Escape") {
                cancelled.current = true;
                setEditing(false);
              }
            }}
            className="min-w-0 flex-1 bg-transparent text-xs tracking-[-0.17px] text-ink outline-none md:text-lg md:tracking-[-0.25px]"
          />
        ) : (
          <span
            onDoubleClick={startEditing}
            className="min-w-0 text-xs tracking-[-0.17px] text-ink group-has-checked/row:text-done group-has-checked/row:line-through md:text-lg md:tracking-[-0.25px]"
          >
            {todo.text}
          </span>
        )}
      </label>
      <button
        type="button"
        aria-label={`Delete ${todo.text}`}
        onClick={() => onDelete(todo.id)}
        className="ml-4 shrink-0 cursor-pointer text-muted hover:text-ink focus-visible:opacity-100 md:opacity-0 md:group-hover/item:opacity-100"
      >
        <IconCross className="size-4 md:size-4.5" />
      </button>
    </li>
  );
}
