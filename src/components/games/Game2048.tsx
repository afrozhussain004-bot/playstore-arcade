import { useCallback, useEffect, useState } from "react";
import { Stat } from "./SnakeGame";

type Board = number[][];

function emptyBoard(): Board {
  return Array.from({ length: 4 }, () => Array(4).fill(0));
}

function addTile(board: Board): Board {
  const spots: [number, number][] = [];
  board.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v === 0) spots.push([r, c]);
    }),
  );
  if (!spots.length) return board;
  const [r, c] = spots[Math.floor(Math.random() * spots.length)]!;
  const next = board.map((row) => [...row]);
  next[r]![c] = Math.random() < 0.9 ? 2 : 4;
  return next;
}

function collapse(line: number[]): { line: number[]; gained: number } {
  const vals = line.filter((v) => v !== 0);
  const out: number[] = [];
  let gained = 0;
  for (let i = 0; i < vals.length; i++) {
    const v = vals[i]!;
    if (v === vals[i + 1]) {
      out.push(v * 2);
      gained += v * 2;
      i++;
    } else {
      out.push(v);
    }
  }
  while (out.length < 4) out.push(0);
  return { line: out, gained };
}

function rotate(board: Board): Board {
  return board[0]!.map((_, c) => board.map((row) => row[c]!).reverse());
}

function move(board: Board, dir: "left" | "right" | "up" | "down") {
  let work = board.map((row) => [...row]);
  const turns = { left: 0, up: 1, right: 2, down: 3 }[dir];
  for (let i = 0; i < turns; i++) work = rotate(work);
  let gained = 0;
  work = work.map((row) => {
    const res = collapse(row);
    gained += res.gained;
    return res.line;
  });
  for (let i = 0; i < (4 - turns) % 4; i++) work = rotate(work);
  return { board: work, gained };
}

function same(a: Board, b: Board) {
  return a.every((row, r) => row.every((v, c) => v === b[r]![c]));
}

function hasMoves(board: Board) {
  return (["left", "right", "up", "down"] as const).some(
    (d) => !same(board, move(board, d).board),
  );
}

const TILE_STYLES: Record<number, string> = {
  0: "bg-background/50 text-transparent",
  2: "bg-secondary text-foreground",
  4: "bg-muted text-foreground",
  8: "bg-accent/30 text-foreground",
  16: "bg-accent/50 text-foreground",
  32: "bg-primary/50 text-foreground",
  64: "bg-primary/70 text-primary-foreground",
  128: "bg-primary text-primary-foreground",
  256: "bg-hot/70 text-hot-foreground",
  512: "bg-hot text-hot-foreground",
  1024: "bg-accent text-accent-foreground",
  2048: "bg-accent text-accent-foreground",
};

export function Game2048() {
  const [board, setBoard] = useState<Board>(emptyBoard);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [over, setOver] = useState(false);

  const push = useCallback(
    (dir: "left" | "right" | "up" | "down") => {
      setBoard((prev) => {
        const res = move(prev, dir);
        if (same(prev, res.board)) return prev;
        const next = addTile(res.board);
        setScore((s) => {
          const total = s + res.gained;
          setBest((b) => Math.max(b, total));
          return total;
        });
        if (!hasMoves(next)) setOver(true);
        return next;
      });
    },
    [],
  );

  // Seed after hydration: random tiles must not differ between server and client.
  useEffect(() => {
    setBoard(addTile(addTile(emptyBoard())));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, "left" | "right" | "up" | "down"> = {
        ArrowLeft: "left",
        ArrowRight: "right",
        ArrowUp: "up",
        ArrowDown: "down",
        a: "left",
        d: "right",
        w: "up",
        s: "down",
      };
      const dir = map[e.key];
      if (dir) {
        e.preventDefault();
        push(dir);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [push]);

  const reset = () => {
    setBoard(addTile(addTile(emptyBoard())));
    setScore(0);
    setOver(false);
  };

  const btn =
    "flex size-12 items-center justify-center rounded-md border border-border bg-card font-display text-lg text-foreground active:bg-secondary";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-3">
        <Stat label="Score" value={score} />
        <Stat label="Best" value={best} />
      </div>
      <div className="grid w-full max-w-[380px] grid-cols-4 gap-2 rounded-lg border border-border bg-muted/40 p-2">
        {board.flatMap((row, r) =>
          row.map((v, c) => (
            <div
              key={`${r}-${c}`}
              className={`flex aspect-square items-center justify-center rounded-md font-display text-xl font-bold ${
                TILE_STYLES[v] ?? "bg-accent text-accent-foreground"
              }`}
            >
              {v || "0"}
            </div>
          )),
        )}
      </div>
      <div className="grid grid-cols-3 gap-2 sm:hidden">
        <span />
        <button className={btn} onClick={() => push("up")} aria-label="Up">
          ↑
        </button>
        <span />
        <button className={btn} onClick={() => push("left")} aria-label="Left">
          ←
        </button>
        <button className={btn} onClick={() => push("down")} aria-label="Down">
          ↓
        </button>
        <button className={btn} onClick={() => push("right")} aria-label="Right">
          →
        </button>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={reset}
          className="rounded-md px-5 py-2 font-display text-sm font-bold text-primary-foreground"
          style={{ backgroundImage: "var(--gradient-neon)" }}
        >
          New game
        </button>
        <p className="text-sm text-muted-foreground">
          {over ? "No moves left — try again." : "Arrow keys or WASD to slide tiles."}
        </p>
      </div>
    </div>
  );
}
