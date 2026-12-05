import type { Profile } from "../data/profile";
import { CardFace } from "./CardFace";
import { LineText } from "./LineText";

type Props = { readonly profile: Profile; readonly inactive: boolean };

export function CardFront({ profile, inactive }: Props) {
  return (
    <CardFace side="front" label="Card front" inactive={inactive}>
      <div className="flex flex-col items-center gap-3 text-center min-[720px]:flex-row min-[720px]:items-start min-[720px]:justify-between min-[720px]:text-right">
        <span className="font-sc text-[1.15rem] font-semibold min-[720px]:text-left min-[720px]:text-[--spacing(36)]">
          <LineText line={profile.site} />
        </span>
        <div className="flex flex-col items-center gap-0.5 min-[720px]:items-end">
          <span className="font-sc text-[1.15rem] font-semibold min-[720px]:text-[--spacing(36)]">
            {profile.company.name}
          </span>
          <span className="font-sc text-[0.85rem] font-medium min-[720px]:text-[--spacing(22)]">
            {profile.company.focus}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-1.5 py-7 text-center min-[720px]:gap-10 min-[720px]:py-0">
        <h1 className="font-sc text-[1.7rem] leading-[1.15] font-semibold min-[720px]:text-[--spacing(60)]">
          {profile.name}
        </h1>
        <p className="font-sc text-[1.2rem] font-medium min-[720px]:text-[--spacing(42)]">
          {profile.title}
        </p>
      </div>

      <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-center font-sc text-[0.95rem] font-semibold wrap-anywhere min-[720px]:flex-nowrap min-[720px]:gap-x-22 min-[720px]:text-[--spacing(26)]">
        <LineText line={profile.github} />
        <span aria-hidden="true">·</span>
        <LineText line={profile.linkedin} />
      </p>
    </CardFace>
  );
}
