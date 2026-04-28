import Link from "next/link";
import { GameCard } from "@/components/GameCard";
import { games } from "@/data/games";

const buttonClass =
  "inline-flex min-h-12 items-center justify-center rounded-full px-5 font-black transition";

export default function Home() {
  const featured = games[0];
  const secondaryGames = games.slice(1);

  return (
    <>
      <section className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 sm:py-14 md:grid-cols-[0.88fr_1.12fr] md:px-8 lg:gap-12 lg:px-12 lg:py-18">
        <div>
          <p className="text-xs font-black uppercase text-brand">Your ultimate gaming hub</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Pick a game. Beat your last run.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cyan-100/70">
            A lightweight arcade of puzzle, reflex, memory, and word games built
            for quick sessions on desktop and mobile.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className={`${buttonClass} bg-brand text-slate-950 shadow-[0_0_28px_rgba(57,231,255,0.35)] hover:bg-white`} href="/games">
              Browse library
            </Link>
            <Link
              className={`${buttonClass} border border-fuchsia-300/30 bg-white/5 text-white hover:border-brand hover:bg-cyan-300/10`}
              href={`/games/${featured.slug}`}
            >
              Start featured game
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-cyan-400/20 blur-3xl" />
          <img
            className="relative mb-5 aspect-[11/6] w-full rounded-[2rem] object-cover shadow-[0_0_60px_rgba(57,231,255,0.18)] ring-1 ring-cyan-300/20"
            src="/logo.png"
            alt="Flexora gaming hub"
          />
          <GameCard game={featured} featured />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 md:px-8 lg:px-12">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-black uppercase text-brand">Game library</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Fresh games to try
            </h2>
          </div>
          <Link
            className="w-fit rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-sm font-black text-cyan-100/80 hover:bg-cyan-300/10 hover:text-white"
            href="/games"
          >
            View all games
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {secondaryGames.map((game) => (
            <GameCard game={game} key={game.slug} />
          ))}
        </div>
      </section>
    </>
  );
}
