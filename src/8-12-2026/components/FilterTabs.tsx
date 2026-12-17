import type { TodoFilter } from "../contracts/todo";

const filters: readonly { readonly value: TodoFilter; readonly label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

type Props = { readonly current: TodoFilter; readonly onChange: (filter: TodoFilter) => void };

export function FilterTabs({ current, onChange }: Props) {
  return (
    <nav aria-label="Filter todos">
      <ul className="flex gap-5 text-sm font-bold tracking-[-0.19px]">
        {filters.map((filter) => (
          <li key={filter.value}>
            <button
              type="button"
              aria-pressed={filter.value === current}
              onClick={() => onChange(filter.value)}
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
