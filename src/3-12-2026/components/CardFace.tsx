import type { ReactNode } from "react";

const face =
  "col-start-1 row-start-1 flex min-h-104 flex-col rounded-md bg-paper px-6 py-7 text-ink shadow-[0_24px_56px_#00000080] text-shadow-[0_1px_0_#ffffffb3] backface-hidden min-[720px]:aspect-7/4 min-[720px]:min-h-0 min-[720px]:px-84 min-[720px]:pt-72 min-[720px]:pb-64 min-[720px]:[--spacing:calc(100cqw/1050)]";

type Props = {
  readonly side: "front" | "back";
  readonly label: string;
  readonly inactive: boolean;
  readonly children: ReactNode;
};

export function CardFace({ side, label, inactive, children }: Props) {
  return (
    <section
      className={side === "back" ? `${face} rotate-y-180` : face}
      aria-label={label}
      inert={inactive}
    >
      {children}
    </section>
  );
}
