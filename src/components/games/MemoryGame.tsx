import { useCallback, useEffect, useState } from "react";
import { Stat } from "./SnakeGame";

const SYMBOLS = ["◆", "▲", "●", "★", "⬢", "✦", "❖", "◼"];

type Card = { id: number; symbol: string; flipped: boolean; cleared: boolean };

function shuffled(): Card[] {
  const deck = [...SYMBOLS, ...SYMBOLS]
    .map((symbol, i) => ({ symbol, sort: Math.random(), id: i }))
    .sort((a, b) => a.sort - b.sort)
    .map((c, i) => ({ id: i, symbol: c.symbol, flipped: false, cleared: false }));
  return deck;
}

export function MemoryGame() {
  const [cards, setCards] = useState<Card[]>(() =>
    [...SYMBOLS, ...SYMBOLS].map((symbol, i) => ({ id: i, symbol, flipped: false, cleared: false })),
  );
  const [moves, setMoves] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const cleared = cards.filter((c) => c.cleared).length / 2;
  const won = cleared === SYMBOLS.length;

  // Shuffle after hydration so server and client markup match.
  useEffect(() => {
    setCards(shuffled());
  }, []);

  const flip = useCallback(
    (id: number) => {
      if (picked.length === 2) return;
      const card = cards.find((c) => c.id === id);
      if (!card || card.flipped || card.cleared) return;
      setCards((prev) => prev.map((c) => (c.id === id ? { ...c, flipped: true } : c)));
      setPicked((prev) => [...prev, id]);
    },
    [cards, picked],
  );

  useEffect(() => {
    if (picked.length !== 2) return;
    const [a, b] = picked.map((id) => cards.find((c) => c.id === id)!) as [Card, Card];
    setMoves((m) => m + 1);
    const match = a.symbol === b.symbol;
    const id = window.setTimeout(() => {
      setCards((prev) =>
        prev.map((c) =>
          c.id === a.id || c.id === b.id
            ? { ...c, flipped: match, cleared: match }
            : c,
        ),
      );
      setPicked([]);
    }, match ? 320 : 700);
    return () => window.clearTimeout(id);
  }, [picked, cards]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-3">
        <Stat label="Moves" value={moves} />
        <Stat label="Pairs" value={`${cleared}/${SYMBOLS.length}`} />
      </div>
      <div className="grid w-full max-w-[400px] grid-cols-4 gap-2">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => flip(card.id)}
            className={`flex aspect-square items-center justify-center rounded-lg border text-2xl transition-all duration-200 ${
              card.flipped || card.cleared
                ? "border-accent/60 bg-card text-accent"
                : "border-border text-transparent"
            }`}
            style={
              card.flipped || card.cleared
                ? undefined
                : { backgroundImage: "var(--gradient-surface)" }
            }
            aria-label={card.flipped || card.cleared ? card.symbol : "Hidden tile"}
          >
            {card.flipped || card.cleared ? card.symbol : "?"}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            setCards(shuffled());
            setMoves(0);
            setPicked([]);
          }}
          className="rounded-md px-5 py-2 font-display text-sm font-bold text-primary-foreground"
          style={{ backgroundImage: "var(--gradient-neon)" }}
        >
          Shuffle
        </button>
        <p className="text-sm text-muted-foreground">
          {won ? `Cleared in ${moves} moves!` : "Find all eight matching pairs."}
        </p>
      </div>
    </div>
  );
}
