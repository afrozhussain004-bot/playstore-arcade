import { createFileRoute, Link } from "@tanstack/react-router";
import { playableGames } from "@/data/games";
import { GameArt } from "@/components/GameCard";

export const Route = createFileRoute("/arcade")({
  head: () => ({
    meta: [
      { title: "Instant Arcade — NEONPLAY" },
      {
        name: "description",
        content:
          "Play Pixel Serpent, Tile Cascade 2048 and Circuit Memory instantly in your browser — no install, no account.",
      },
      { property: "og:title", content: "Instant Arcade — NEONPLAY" },
      {
        property: "og:description",
        content:
          "Three browser arcade games you can play instantly: snake, 2048 and memory match.",
      },
    ],
  }),
  component: Arcade,
});

function Arcade() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">
        Instant <span className="neon-text">Arcade</span>
      </h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Pick a cabinet and play. Everything here runs in the browser and saves
        nothing but your pride.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {playableGames.map((game) => (
          <Link
            key={game.slug}
            to="/play/$game"
            params={{ game: game.playable! }}
            className="neon-panel overflow-hidden transition-all hover:-translate-y-1 hover:neon-glow"
          >
            <GameArt game={game} className="aspect-[16/9] w-full rounded-none" />
            <div className="p-5">
              <h2 className="font-display text-lg font-bold">{game.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{game.description}</p>
              <span className="mt-4 inline-block font-display text-sm font-bold text-accent">
                Play now →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
