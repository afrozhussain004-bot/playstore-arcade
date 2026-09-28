import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { playableGames, type PlayableId } from "@/data/games";
import { SnakeGame } from "@/components/games/SnakeGame";
import { Game2048 } from "@/components/games/Game2048";
import { MemoryGame } from "@/components/games/MemoryGame";

const TITLES: Record<PlayableId, string> = {
  snake: "Pixel Serpent",
  "2048": "Tile Cascade 2048",
  memory: "Circuit Memory",
};

export const Route = createFileRoute("/play/$game")({
  loader: ({ params }) => {
    const entry = playableGames.find((g) => g.playable === params.game);
    if (!entry) throw notFound();
    return { slug: entry.slug, title: entry.title, tagline: entry.tagline };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable — NEONPLAY" }, { name: "robots", content: "noindex" }],
      };
    }
    return {
      meta: [
        { title: `Play ${loaderData.title} — NEONPLAY` },
        { name: "description", content: loaderData.tagline },
        { property: "og:title", content: `Play ${loaderData.title} — NEONPLAY` },
        { property: "og:description", content: loaderData.tagline },
      ],
    };
  },
  component: PlayPage,
});

function PlayPage() {
  const { game } = Route.useParams();
  const data = Route.useLoaderData();
  const id = game as PlayableId;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        to="/arcade"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to arcade
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{TITLES[id] ?? data.title}</h1>
      <p className="mt-1 text-muted-foreground">{data.tagline}</p>
      <div className="neon-panel mt-8 p-6">
        {id === "snake" ? <SnakeGame /> : null}
        {id === "2048" ? <Game2048 /> : null}
        {id === "memory" ? <MemoryGame /> : null}
      </div>
    </div>
  );
}
