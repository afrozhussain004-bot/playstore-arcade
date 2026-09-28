import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Download, Star, Gamepad2 } from "lucide-react";
import { games, getGame } from "@/data/games";
import { GameArt, GameCard } from "@/components/GameCard";

export const Route = createFileRoute("/game/$slug")({
  loader: ({ params }) => {
    const game = getGame(params.slug);
    if (!game) throw notFound();
    return { game };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable — NEONPLAY" }, { name: "robots", content: "noindex" }],
      };
    }
    const { game } = loaderData;
    return {
      meta: [
        { title: `${game.title} — NEONPLAY` },
        { name: "description", content: game.tagline },
        { property: "og:title", content: `${game.title} — NEONPLAY` },
        { property: "og:description", content: game.tagline },
      ],
    };
  },
  component: GameDetail,
});

function GameDetail() {
  const { game } = Route.useLoaderData();
  const related = games
    .filter((g) => g.category === game.category && g.slug !== game.slug)
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to store
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[280px_1fr]">
        <GameArt game={game} className="aspect-square w-full" />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {game.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{game.title}</h1>
          <p className="mt-1 text-muted-foreground">{game.studio}</p>
          <p className="mt-4 max-w-2xl text-lg">{game.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {game.playable ? (
              <Link
                to="/play/$game"
                params={{ game: game.playable }}
                className="inline-flex items-center gap-2 rounded-md px-6 py-3 font-display text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
                style={{ backgroundImage: "var(--gradient-neon)" }}
              >
                <Gamepad2 className="size-4" /> Play in browser
              </Link>
            ) : (
              <button
                className="inline-flex items-center gap-2 rounded-md px-6 py-3 font-display text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
                style={{ backgroundImage: "var(--gradient-neon)" }}
              >
                <Download className="size-4" /> {game.price === "Free" ? "Install" : game.price}
              </button>
            )}
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Fact label="Rating" value={game.rating.toFixed(1)} icon />
            <Fact label="Downloads" value={game.downloads} />
            <Fact label="Size" value={game.size} />
            <Fact label="Age" value={game.ageRating} />
          </dl>

          <div className="neon-panel mt-8 p-6">
            <h2 className="font-display text-lg font-bold">About this game</h2>
            <p className="mt-2 text-muted-foreground">{game.description}</p>
          </div>
        </div>
      </div>

      {related.length ? (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">More {game.category}</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {related.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function Fact({ label, value, icon }: { label: string; value: string; icon?: boolean }) {
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3">
      <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</dt>
      <dd className="mt-1 flex items-center gap-1 font-display text-lg font-bold">
        {icon ? <Star className="size-4 fill-current text-accent" /> : null}
        {value}
      </dd>
    </div>
  );
}
