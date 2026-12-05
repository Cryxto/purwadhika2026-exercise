import type { Line } from "../data/profile";

export function LineText({ line }: { readonly line: Line }) {
  const content =
    line.href === undefined ? (
      line.text
    ) : (
      <a
        href={line.href}
        target="_blank"
        rel="noopener noreferrer"
        className="border-b border-transparent hover:border-current focus-visible:border-current focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink"
      >
        {line.text}
      </a>
    );

  if (line.note === undefined) return <>{content}</>;

  return (
    <>
      {content}
      <span className="ml-[0.6em] text-ink-soft">{line.note}</span>
    </>
  );
}
