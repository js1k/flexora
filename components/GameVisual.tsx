import type { GameSlug } from "@/data/games";

type GameVisualProps = {
  slug: GameSlug;
};

export function GameVisual({ slug }: GameVisualProps) {
  if (slug === "number-merge") {
    return (
      <div className="relative z-10 grid h-full min-h-36 grid-cols-4 gap-2">
        {[2, 4, 8, 16, 32, 64, 128, 256].map((value) => (
          <span
            className="grid aspect-square place-items-center rounded-xl bg-white/88 text-lg font-black text-slate-950 shadow-sm"
            key={value}
          >
            {value}
          </span>
        ))}
      </div>
    );
  }

  if (slug === "snake-dash") {
    return (
      <div className="relative z-10 grid h-full min-h-36 grid-cols-6 gap-2">
        {Array.from({ length: 24 }, (_, index) => (
          <span
            className={[
              "rounded-lg",
              [7, 8, 9, 15].includes(index) ? "bg-white" : "bg-white/20",
              index === 20 ? "bg-rose-100" : ""
            ].join(" ")}
            key={index}
          />
        ))}
      </div>
    );
  }

  if (slug === "memory-orbit") {
    return (
      <div className="relative z-10 grid h-full min-h-36 grid-cols-4 gap-2">
        {["Sun", "", "Moon", "", "", "Star", "", "Comet"].map((label, index) => (
          <span
            className="grid aspect-square place-items-center rounded-xl bg-white/20 text-xs font-black text-white ring-1 ring-white/30"
            key={`${label}-${index}`}
          >
            {label}
          </span>
        ))}
      </div>
    );
  }

  if (slug === "color-chain") {
    return (
      <div className="relative z-10 grid h-full min-h-36 grid-cols-2 gap-3">
        <span className="rounded-2xl bg-red-100 shadow-inner" />
        <span className="rounded-2xl bg-blue-100 shadow-inner" />
        <span className="rounded-2xl bg-green-100 shadow-inner" />
        <span className="rounded-2xl bg-amber-100 shadow-inner" />
      </div>
    );
  }

  if (slug === "word-spark") {
    return (
      <div className="relative z-10 grid h-full min-h-36 content-center gap-2">
        {["SPARK", "ORBIT", "LIGHT"].map((word) => (
          <span className="grid grid-cols-5 gap-2" key={word}>
            {word.split("").map((letter, index) => (
              <span
                className="grid aspect-square place-items-center rounded-lg bg-white/88 text-sm font-black text-slate-950"
                key={`${letter}-${index}`}
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="relative z-10 grid h-full min-h-36 grid-cols-5 gap-2">
      {Array.from({ length: 25 }, (_, index) => (
        <span
          className={index === 12 ? "rounded-lg bg-white shadow-lg" : "rounded-lg bg-white/20"}
          key={index}
        />
      ))}
    </div>
  );
}
