import Link from "next/link";
import type { Game } from "@/data/games";
import { GameVisual } from "@/components/GameVisual";

const toneMap: Record<Game["category"], string> = {
  Puzzle: "from-teal-500 to-sky-500",
  Arcade: "from-amber-500 to-rose-500",
  Memory: "from-violet-500 to-fuchsia-500",
  Focus: "from-red-500 to-orange-500",
  Word: "from-blue-600 to-cyan-500",
  Reflex: "from-emerald-500 to-lime-500"
};

type GameCardProps = {
  game: Game;
  featured?: boolean;
};

export function GameCard({ game, featured = false }: GameCardProps) {
  return (
    <Link
      className={[
        "group overflow-hidden rounded-3xl border border-cyan-300/15 bg-white/[0.06] shadow-[0_18px_60px_rgba(0,0,0,0.25)] backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-brand/45 hover:shadow-[0_0_42px_rgba(57,231,255,0.18)]",
        featured ? "grid gap-0 lg:grid-cols-[0.9fr_1.1fr]" : "grid"
      ].join(" ")}
      href={`/games/${game.slug}`}
    >
      <div className={`relative min-h-44 bg-gradient-to-br ${toneMap[game.category]} p-5`}>
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.24)_0_1px,transparent_1px_14px)] opacity-45" />
        <div className="absolute inset-0 bg-slate-950/25" />
        <GameVisual slug={game.slug} />
      </div>
      <div className="grid min-h-56 content-between gap-5 p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-black text-cyan-100 ring-1 ring-cyan-300/20">
              {game.category}
            </span>
            <span className="rounded-full bg-fuchsia-300/10 px-3 py-1 text-xs font-black text-fuchsia-100 ring-1 ring-fuchsia-300/20">
              {game.duration}
            </span>
          </div>
          <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">
            {game.title}
          </h2>
          <p className="mt-3 leading-7 text-cyan-100/65">{game.tagline}</p>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-cyan-300/10 pt-4">
          <span className="text-sm font-extrabold text-cyan-100/55">{game.difficulty}</span>
          <span className="rounded-full bg-white px-4 py-2 text-sm font-black text-slate-950 transition group-hover:bg-brand">
            Play now
          </span>
        </div>
      </div>
    </Link>
  );
}
