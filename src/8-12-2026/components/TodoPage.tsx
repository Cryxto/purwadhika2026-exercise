import type { TodoFilter, TodoItem, TodoTheme } from "../contracts/todo";
import { FilterTabs } from "./FilterTabs";
import { TodoCard } from "./TodoCard";
import { TodoForm } from "./TodoForm";
import { TodoHeader } from "./TodoHeader";

type Props = {
  readonly theme: TodoTheme;
  readonly todos: readonly TodoItem[];
  readonly filter: TodoFilter;
};

const page = "relative min-h-dvh bg-page font-sans text-ink";

export function TodoPage({ theme, todos, filter }: Props) {
  return (
    <div className={theme === "dark" ? `dark ${page}` : page}>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-50 bg-linear-to-bl from-[#5596ff] via-[#9a6bf3] to-[#c058f3] md:h-75 dark:from-[#3710bd] dark:via-[#6a1bb5] dark:to-[#a42395]"
      />

      <main className="relative mx-auto w-full max-w-[540px] px-6 pt-12 pb-10 md:px-0 md:pt-[67px]">
        <TodoHeader theme={theme} />

        <div className="mt-8 md:mt-[53px]">
          <TodoForm />
        </div>

        <TodoCard todos={todos} filter={filter} />

        <div className="mt-4 flex h-12 items-center justify-center rounded-[5px] bg-card shadow-card md:hidden">
          <FilterTabs current={filter} />
        </div>

        <p className="mt-10 text-center text-sm tracking-[-0.19px] text-muted">
          Drag and drop to reorder list
        </p>
      </main>
    </div>
  );
}
