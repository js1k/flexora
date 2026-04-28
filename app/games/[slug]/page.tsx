import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { GameShell } from "@/components/GameShell";
import { GameVisual } from "@/components/GameVisual";
import { games, getGame } from "@/data/games";

const eyebrowClass = "text-xs font-extrabold uppercase tracking-normal text-brand";
const metaPillClass =
  "w-fit rounded-full bg-cyan-300/10 px-3 py-1.5 text-xs font-black text-cyan-100 ring-1 ring-cyan-300/20";

type GamePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);

  if (!game) {
    return {};
  }

  return {
    title: `${game.title} - Play Free Online`,
    description: game.description,
    alternates: {
      canonical: `/games/${game.slug}`
    },
    openGraph: {
      title: `${game.title} - Flexora Games`,
      description: game.tagline,
      url: `/games/${game.slug}`,
      type: "article"
    }
  };
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = getGame(slug);

  if (!game) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.title,
    description: game.description,
    genre: game.category,
    gamePlatform: "Web browser",
    applicationCategory: "Game",
    operatingSystem: "Any"
  };

  return (
    <article className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8 lg:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="grid gap-5 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
        <aside className="overflow-hidden rounded-3xl border border-cyan-300/15 bg-white/[0.06] shadow-[0_18px_70px_rgba(0,0,0,0.28)] backdrop-blur">
          <div
            className="relative min-h-52 p-5"
            style={
              {
                background: `linear-gradient(135deg, ${game.accent}, #7c3cff 46%, #050816)`
              } as CSSProperties
            }
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.22)_0_1px,transparent_1px_14px)] opacity-60" />
            <GameVisual slug={game.slug} />
          </div>
          <div className="p-6">
            <Link
              className="mb-5 inline-flex rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-sm font-black text-cyan-100/75 hover:bg-cyan-300/10 hover:text-white"
              href="/games"
            >
              All games
            </Link>
            <p className={eyebrowClass}>{game.category} game</p>
            <h1 className="mt-3 text-4xl font-black leading-none tracking-tight text-white sm:text-5xl">
              {game.title}
            </h1>
            <p className="mt-5 text-base leading-8 text-cyan-100/65">{game.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className={metaPillClass}>{game.difficulty}</span>
              <span className={metaPillClass}>{game.duration}</span>
            </div>
          </div>
        </aside>

        <GameShell slug={game.slug} title={game.title} />
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.95fr_0.95fr]">
        <div className="rounded-3xl border border-cyan-300/15 bg-white/[0.06] p-6 shadow-lg shadow-black/20 backdrop-blur">
          <h2 className="text-2xl font-black text-white">About {game.title}</h2>
          <p className="mt-3 leading-8 text-cyan-100/65">{game.description}</p>
        </div>
        <div className="rounded-3xl border border-cyan-300/15 bg-white/[0.06] p-6 shadow-lg shadow-black/20 backdrop-blur">
          <h2 className="text-2xl font-black text-white">How to play</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-cyan-100/65">
            {game.howToPlay.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-cyan-300/15 bg-white/[0.06] p-6 shadow-lg shadow-black/20 backdrop-blur">
          <h2 className="text-2xl font-black text-white">Tips</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-cyan-100/65">
            {game.tips.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
