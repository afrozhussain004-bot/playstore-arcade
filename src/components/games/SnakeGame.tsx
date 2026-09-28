import { useCallback, useEffect, useRef, useState } from "react";

const SIZE = 18;
type Point = { x: number; y: number };
type Dir = "up" | "down" | "left" | "right";

const DELTAS: Record<Dir, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

function randomFood(snake: Point[]): Point {
  while (true) {
    const p = {
      x: Math.floor(Math.random() * SIZE),
      y: Math.floor(Math.random() * SIZE),
    };
    if (!snake.some((s) => s.x === p.x && s.y === p.y)) return p;
  }
}

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 9, y: 9 }]);
  const [food, setFood] = useState<Point>({ x: 4, y: 4 });
  const [dir, setDir] = useState<Dir>("right");
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const dirRef = useRef<Dir>("right");

  const turn = useCallback((next: Dir) => {
    const cur = dirRef.current;
    if (
      (cur === "up" && next === "down") ||
      (cur === "down" && next === "up") ||
      (cur === "left" && next === "right") ||
      (cur === "right" && next === "left")
    )
      return;
    dirRef.current = next;
    setDir(next);
  }, []);

  const reset = useCallback(() => {
    setSnake([{ x: 9, y: 9 }]);
    setFood({ x: 4, y: 4 });
    dirRef.current = "right";
    setDir("right");
    setScore(0);
    setOver(false);
    setRunning(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, Dir> = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        s: "down",
        a: "left",
        d: "right",
      };
      const next = map[e.key];
      if (next) {
        e.preventDefault();
        turn(next);
        setRunning(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [turn]);

  useEffect(() => {
    if (!running || over) return;
    const speed = Math.max(70, 160 - score * 3);
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const d = DELTAS[dirRef.current];
        const h = prev[0]!;
        const head = { x: h.x + d.x, y: h.y + d.y };
        if (
          head.x < 0 ||
          head.y < 0 ||
          head.x >= SIZE ||
          head.y >= SIZE ||
          prev.some((s) => s.x === head.x && s.y === head.y)
        ) {
          setOver(true);
          setRunning(false);
          setBest((b) => Math.max(b, score));
          return prev;
        }
        const ate = head.x === food.x && head.y === food.y;
        const next = [head, ...prev];
        if (ate) {
          setScore((s) => s + 1);
          setFood(randomFood(next));
        } else {
          next.pop();
        }
        return next;
      });
    }, speed);
    return () => window.clearInterval(id);
  }, [running, over, food, score]);

  const cells = Array.from({ length: SIZE * SIZE }, (_, i) => {
    const x = i % SIZE;
    const y = Math.floor(i / SIZE);
    const isHead = snake[0]!.x === x && snake[0]!.y === y;
    const isBody = !isHead && snake.some((s) => s.x === x && s.y === y);
    const isFood = food.x === x && food.y === y;
    return { key: i, isHead, isBody, isFood };
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <ScoreBar score={score} best={best} />
      <div
        className="grid w-full max-w-[420px] gap-px rounded-lg border border-border bg-muted/40 p-2"
        style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}
      >
        {cells.map((c) => (
          <div
            key={c.key}
            className={`aspect-square rounded-[2px] ${
              c.isHead
                ? "bg-accent"
                : c.isBody
                  ? "bg-primary-glow"
                  : c.isFood
                    ? "bg-hot"
                    : "bg-background/60"
            }`}
          />
        ))}
      </div>
      <Controls
        onDir={(d) => {
          turn(d);
          setRunning(true);
        }}
      />
      <div className="flex items-center gap-3">
        <button
          onClick={() => (over ? reset() : setRunning((r) => !r))}
          className="rounded-md px-5 py-2 font-display text-sm font-bold text-primary-foreground"
          style={{ backgroundImage: "var(--gradient-neon)" }}
        >
          {over ? "Play again" : running ? "Pause" : "Start"}
        </button>
        <p className="text-sm text-muted-foreground">
          {over ? "Game over — nice run." : "Arrow keys, WASD or the pad below."}
        </p>
      </div>
    </div>
  );
}

function ScoreBar({ score, best }: { score: number; best: number }) {
  return (
    <div className="flex gap-3">
      <Stat label="Score" value={score} />
      <Stat label="Best" value={best} />
    </div>
  );
}

export function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-2 text-center">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="font-display text-xl font-bold text-foreground">{value}</p>
    </div>
  );
}

function Controls({ onDir }: { onDir: (d: Dir) => void }) {
  const btn =
    "flex size-12 items-center justify-center rounded-md border border-border bg-card font-display text-lg text-foreground active:bg-secondary";
  return (
    <div className="grid grid-cols-3 gap-2 sm:hidden">
      <span />
      <button className={btn} onClick={() => onDir("up")} aria-label="Up">
        ↑
      </button>
      <span />
      <button className={btn} onClick={() => onDir("left")} aria-label="Left">
        ←
      </button>
      <button className={btn} onClick={() => onDir("down")} aria-label="Down">
        ↓
      </button>
      <button className={btn} onClick={() => onDir("right")} aria-label="Right">
        →
      </button>
    </div>
  );
}
