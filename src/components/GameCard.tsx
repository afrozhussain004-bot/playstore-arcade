import { Link } from "@tanstack/react-router";
import { Star, Download, Gamepad2 } from "lucide-react";
import type { Game } from "@/data/games";

export function GameArt({ game, className = "" }: { game: Game; className?: string }) {
  const initials = game.title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      className={`relative overflow-hidden rounded-lg grid-floor ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${game.tint[0]}, ${game.tint[1]})`,
      }}
    >
      <div className="absolute inset-0 grid-floor opacity-40" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-4xl font-bold text-background/80 drop-shadow-sm">
          {initials}
        </span>
      </div>
    </div>
  );
}

export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      to="/game/$slug"
      params={{ slug: game.slug }}
      className="group neon-panel block p-3 transition-all duration-300 hover:-translate-y-1 hover:neon-glow"
    >
      <GameArt game={game} className="aspect-square w-full" />
      <div className="mt-3 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-sm font-semibold leading-tight text-foreground">
            {game.title}
          </h3>
          {game.playable ? (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
              <Gamepad2 className="size-3" /> Play
            </span>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">{game.studio}</p>
        <div className="flex items-center gap-3 pt-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 text-foreground">
            <Star className="size-3 fill-current text-accent" />
            {game.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Download className="size-3" />
            {game.downloads}
          </span>
          <span className="ml-auto font-semibold text-foreground">{game.price}</span>
        </div>
      </div>
    </Link>
  );
}
