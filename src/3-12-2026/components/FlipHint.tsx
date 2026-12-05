export function FlipHint({ flipped }: { readonly flipped: boolean }) {
  const side = flipped ? "front" : "back";

  return (
    <>
      <p
        className="animate-hint-in font-sc text-[0.95rem] font-medium tracking-[0.14em] text-hint opacity-0 motion-reduce:animate-none motion-reduce:opacity-100"
        aria-hidden="true"
      >
        <span className="pointer-fine:hidden">
          <span className="mx-[0.7em] inline-block animate-nudge-left text-[1.2em] leading-none motion-reduce:animate-none">
            ‹
          </span>
          Swipe to see the {side}
          <span className="mx-[0.7em] inline-block animate-nudge-right text-[1.2em] leading-none motion-reduce:animate-none">
            ›
          </span>
        </span>
        <span className="hidden pointer-fine:inline">Click to see the {side}</span>
      </p>
      <span className="sr-only" aria-live="polite">
        {flipped ? "Showing the back of the card" : "Showing the front of the card"}
      </span>
    </>
  );
}
