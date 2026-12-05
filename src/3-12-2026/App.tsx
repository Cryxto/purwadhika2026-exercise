import { ProfileCard } from "./components/ProfileCard";
import { profile } from "./data/profile";

export function App() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-7 bg-board px-4 py-6 font-text text-[#d8d7d2]">
      <ProfileCard profile={profile} />
    </main>
  );
}
