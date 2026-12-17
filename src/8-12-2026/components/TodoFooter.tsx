import type { TodoFilter } from "../contracts/todo";
import { FilterTabs } from "./FilterTabs";

type Props = {
  readonly itemsLeft: number;
  readonly filter: TodoFilter;
  readonly onFilterChange: (filter: TodoFilter) => void;
  readonly onClearCompleted: () => void;
};

export function TodoFooter({ itemsLeft, filter, onFilterChange, onClearCompleted }: Props) {
  return (
    <div className="grid h-12 grid-cols-2 items-center px-5 text-xs tracking-[-0.19px] text-muted md:h-14 md:grid-cols-[1fr_auto_1fr] md:px-6 md:text-sm">
      <p>
        {itemsLeft} {itemsLeft === 1 ? "item" : "items"} left
      </p>
      <div className="hidden md:block">
        <FilterTabs current={filter} onChange={onFilterChange} />
      </div>
      <button
        type="button"
        onClick={onClearCompleted}
        className="cursor-pointer justify-self-end hover:text-ink"
      >
        Clear Completed
      </button>
    </div>
  );
}
