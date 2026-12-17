import { ThemeToggle } from "./ThemeToggle";

export function TodoHeader() {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-[28px] leading-none font-bold tracking-[0.375em] text-white md:text-[40px]">
        TODO
      </h1>
      <ThemeToggle />
    </header>
  );
}
