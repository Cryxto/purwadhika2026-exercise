import type { Profile } from "../data/profile";
import { CardFace } from "./CardFace";
import { DetailRow } from "./DetailRow";

type Props = { readonly profile: Profile; readonly inactive: boolean };

export function CardBack({ profile, inactive }: Props) {
  return (
    <CardFace side="back" label="Card back" inactive={inactive}>
      <header className="flex items-end justify-between gap-4 border-b border-ink/25 pb-3.5 min-[720px]:pb-22">
        <span className="font-sc text-[1.7rem] font-semibold tracking-[0.1em] min-[720px]:text-[calc(var(--spacing)*46)]">
          {profile.handle}
        </span>
        <span className="text-right font-sc text-[1rem] font-semibold text-ink-soft min-[720px]:text-[calc(var(--spacing)*26)]">
          {profile.title}
        </span>
      </header>

      <p className="mt-[1.1rem] text-[1.15rem] leading-[1.3] font-medium italic min-[720px]:mt-22 min-[720px]:text-[calc(var(--spacing)*30)]">
        {profile.tagline}
      </p>

      <dl className="mt-[1.1rem] grid gap-3 min-[720px]:mt-22 min-[720px]:gap-12">
        {profile.details.map((detail) => (
          <DetailRow key={detail.label} detail={detail} />
        ))}
      </dl>
    </CardFace>
  );
}
