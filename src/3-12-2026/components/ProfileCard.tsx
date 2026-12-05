import { useFlipCard } from "../hooks/useFlipCard";
import type { Profile } from "../data/profile";
import { CardBack } from "./CardBack";
import { CardFront } from "./CardFront";
import { FlipHint } from "./FlipHint";

export function ProfileCard({ profile }: { readonly profile: Profile }) {
  const { flipped, handlers } = useFlipCard();

  return (
    <>
      <div
        className="w-full max-w-262.5 cursor-pointer touch-pan-y perspective-[1800px] @container [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#d8d7d2]"
        tabIndex={0}
        role="group"
        aria-roledescription="flip card"
        aria-label="Business card. Press Enter or an arrow key to turn it over."
        {...handlers}
      >
        <div
          className="grid transform-3d transition-transform duration-800 ease-[cubic-bezier(0.2,0.7,0.2,1)] data-[flipped=true]:rotate-y-180 motion-reduce:transition-none"
          data-flipped={flipped}
        >
          <CardFront profile={profile} inactive={flipped} />
          <CardBack profile={profile} inactive={!flipped} />
        </div>
      </div>

      <FlipHint flipped={flipped} />
    </>
  );
}
