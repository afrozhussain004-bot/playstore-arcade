import { Link } from "@tanstack/react-router";
import { Joystick } from "lucide-react";

const navItems = [
  { to: "/", label: "Store" },
  { to: "/arcade", label: "Arcade" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-6 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span
            className="flex size-9 items-center justify-center rounded-lg"
            style={{ backgroundImage: "var(--gradient-neon)" }}
          >
            <Joystick className="size-5 text-primary-foreground" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            NEON<span className="neon-text">PLAY</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-semibold">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border/70 py-8">
      <div className="mx-auto max-w-7xl px-4 text-xs text-muted-foreground">
        NEONPLAY — a demo game catalog. Titles and studios shown are fictional
        examples, not real Play Store listings.
      </div>
    </footer>
  );
}
