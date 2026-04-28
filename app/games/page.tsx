import { GameCard } from "@/components/GameCard";
import { games } from "@/data/games";

export const metadata = {
  title: "Free Browser Games",
  description:
    "Browse all Flexora Games: puzzle, arcade, word, memory, focus, and reflex games playable instantly in your browser."
};

export default function GamesPage() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 md:px-8 lg:px-12">
      <div className="mb-8 max-w-3xl">
        <p className="text-xs font-black uppercase text-brand">All games</p>
        <h1 className="mt-3 text-5xl font-black leading-none tracking-tight text-white sm:text-6xl">
          Fast games for quick breaks.
        </h1>
        <p className="mt-5 text-lg leading-8 text-cyan-100/70">
          Every game on Flexora runs directly in the browser, with no install,
          account, or download required.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {games.map((game) => (
          <GameCard game={game} key={game.slug} />
        ))}
      </div>
    </section>
  );
}
