import type { TodoItem } from "../contracts/todo";
import { IconCheck, IconCross } from "./icons";

export function TodoInput({ todo }: { readonly todo: TodoItem }) {
  return (
    <li className="group/item flex h-13 items-center border-b border-line px-5 md:h-16 md:px-6">
      <label className="group/row flex min-w-0 flex-1 cursor-pointer items-center gap-3 md:gap-6">
        <input
          type="checkbox"
          name="todo"
          id={todo.id}
          defaultChecked={todo.status === "complete"}
          className="peer sr-only"
        />
        <span className="grid size-5 shrink-0 place-items-center rounded-full border border-line group-hover/row:border-check-to peer-focus-visible:ring-2 peer-focus-visible:ring-accent group-has-[:checked]/row:border-transparent group-has-[:checked]/row:bg-linear-to-br group-has-[:checked]/row:from-check-from group-has-[:checked]/row:to-check-to md:size-6">
          <IconCheck className="hidden size-3 text-white group-has-[:checked]/row:block md:size-3.5" />
        </span>
        <span className="min-w-0 text-xs tracking-[-0.17px] text-ink group-has-[:checked]/row:text-done group-has-[:checked]/row:line-through md:text-lg md:tracking-[-0.25px]">
          {todo.text}
        </span>
      </label>
      <button
        type="button"
        aria-label={`Delete ${todo.text}`}
        className="ml-4 shrink-0 cursor-pointer text-muted hover:text-ink focus-visible:opacity-100 md:opacity-0 md:group-hover/item:opacity-100"
      >
        <IconCross className="size-4 md:size-[18px]" />
      </button>
    </li>
  );
}
