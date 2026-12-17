import { useTodoDispatch, useTodoState } from "../context/TodoContext";
import type { TodoFilter } from "../contracts/todo";

const filters: readonly { readonly value: TodoFilter; readonly label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export function FilterTabs() {
  const { filter: current } = useTodoState();
  const dispatch = useTodoDispatch();

  return (
    <nav aria-label="Filter todos">
      <ul className="flex gap-5 text-sm font-bold tracking-[-0.19px]">
        {filters.map((filter) => (
          <li key={filter.value}>
            <button
              type="button"
              aria-pressed={filter.value === current}
              onClick={() => dispatch({ type: "setFilter", filter: filter.value })}
              className={
                filter.value === current
                  ? "cursor-pointer text-accent"
                  : "cursor-pointer text-muted hover:text-ink"
              }
            >
              {filter.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
