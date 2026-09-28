import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Sparkles, Gamepad2 } from "lucide-react";
import heroImage from "@/assets/arcade-hero.jpg";
import { games, categories } from "@/data/games";
import { GameCard, GameArt } from "@/components/GameCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NEONPLAY — Neon Arcade Game Store" },
      {
        name: "description",
        content:
          "Browse a neon-lit catalog of 30 mobile games by category, and play arcade mini-games instantly in your browser.",
      },
      { property: "og:title", content: "NEONPLAY — Neon Arcade Game Store" },
      {
        property: "og:description",
        content:
          "Browse a neon-lit catalog of 30 mobile games by category, and play arcade mini-games instantly in your browser.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const featured = games.filter((g) => g.featured);
  const playable = games.filter((g) => g.playable);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return games.filter((g) => {
      const matchesQuery =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.studio.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      const matchesCategory = category === "All" || g.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={heroImage}
          alt="Neon arcade controller in violet and cyan light"
          width={1600}
          height={912}
          className="absolute inset-0 size-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-accent">
            <Sparkles className="size-4" /> Season 7 live now
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] sm:text-6xl">
            Every game worth your <span className="neon-text">thumbs</span>, in one
            neon storefront.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Thirty hand-picked titles across racing, battle royale, puzzle and
            strategy — plus three arcade games you can play instantly, no install.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/arcade"
              className="inline-flex items-center gap-2 rounded-md px-6 py-3 font-display text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
              style={{ backgroundImage: "var(--gradient-neon)" }}
            >
              <Gamepad2 className="size-4" /> Play instantly
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="font-display text-2xl font-bold">Featured this week</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((game) => (
            <Link
              key={game.slug}
              to="/game/$slug"
              params={{ slug: game.slug }}
              className="group neon-panel overflow-hidden transition-all hover:-translate-y-1 hover:neon-glow"
            >
              <GameArt game={game} className="aspect-[16/10] w-full rounded-none" />
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {game.category}
                </p>
                <h3 className="mt-1 font-display text-base font-bold">{game.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{game.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6">
        <div className="neon-panel flex flex-col gap-4 p-5 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search games, studios or genres"
              className="h-11 w-full rounded-md border border-input bg-background/60 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:border-ring"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  category === c
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-bold">
            {category === "All" ? "All games" : category}
          </h2>
          <p className="text-sm text-muted-foreground">{filtered.length} titles</p>
        </div>
        {filtered.length ? (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {filtered.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-muted-foreground">
            Nothing matches that search yet — try another genre.
          </p>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-4">
        <div className="neon-panel p-6">
          <h2 className="font-display text-2xl font-bold">Play right now</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            No downloads, no accounts. These three run in your browser.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {playable.map((game) => (
              <Link
                key={game.slug}
                to="/play/$game"
                params={{ game: game.playable! }}
                className="group flex items-center gap-4 rounded-lg border border-border p-3 transition-colors hover:border-accent/60"
              >
                <GameArt game={game} className="size-16 shrink-0" />
                <div>
                  <h3 className="font-display text-sm font-bold">{game.title}</h3>
                  <p className="text-xs text-muted-foreground">{game.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
