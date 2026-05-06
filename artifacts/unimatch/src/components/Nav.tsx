import { Link, useLocation } from "wouter";
import { Search, Flame, BarChart2, UserCircle, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Nav() {
  const [location] = useLocation();

  const links = [
    { href: "/compare", label: "Compare", icon: Zap },
    { href: "/rankings", label: "Rankings", icon: BarChart2 },
    { href: "/trending", label: "Trending", icon: Flame },
    { href: "/ai-picks", label: "AI Picks", icon: Search },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold shadow-lg group-hover:shadow-primary/50 transition-all duration-300">
            U
          </div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            UniMatch
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:text-primary",
                  isActive ? "text-foreground drop-shadow-[0_0_8px_hsl(var(--primary)/0.4)]" : "text-muted-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="h-9 w-9 rounded-full bg-muted/50 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <UserCircle className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
