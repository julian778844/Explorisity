import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Compass, Scale, Stethoscope, Briefcase, GraduationCap, Mail, LogIn, LogOut, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProfile, makeProfileFromUsername } from "@/lib/userStore";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Compass, group: "Browse" },
  { href: "/compare", label: "University Comparisons", icon: GraduationCap, group: "Browse" },
  { href: "/rankings", label: "Undergrad Rankings", icon: GraduationCap, group: "Rankings" },
  { href: "/law", label: "Law School Rankings", icon: Scale, group: "Rankings" },
  { href: "/med", label: "Med School Rankings", icon: Stethoscope, group: "Rankings" },
  { href: "/mba", label: "MBA Program Rankings", icon: Briefcase, group: "Rankings" },
  { href: "/trending", label: "Trending Matchups", icon: Compass, group: "Discover" },
  { href: "/ai-picks", label: "AI Picks", icon: Compass, group: "Discover" },
  { href: "/contact", label: "Contact Us", icon: Mail, group: "About" },
];

export default function Nav() {
  const [location, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signInName, setSignInName] = useState("");
  const [profile, setProfile] = useProfile();

  // Close menu when route changes
  useEffect(() => { setMenuOpen(false); }, [location]);

  // Lock body scroll + Escape-to-close when drawer or modal open
  useEffect(() => {
    const anyOpen = menuOpen || signInOpen;
    if (anyOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (signInOpen) setSignInOpen(false);
        else if (menuOpen) setMenuOpen(false);
      }
    };
    if (anyOpen) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, signInOpen]);

  const groups = Array.from(new Set(NAV_LINKS.map((l) => l.group)));

  const handleSignIn = () => {
    if (!signInName.trim()) return;
    setProfile(makeProfileFromUsername(signInName));
    setSignInName("");
    setSignInOpen(false);
    navigate("/profile");
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="explorisity-drawer"
              data-testid="button-menu-open"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:shadow-primary/40 transition-all duration-300">
                <Compass className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="leading-none">
                <div className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600">
                  Explorisity
                </div>
                <div className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase mt-0.5">
                  Explore · Compare · Decide
                </div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {profile ? (
              <Link
                href="/profile"
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card hover-elevate transition-all"
                data-testid="link-profile"
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-black"
                  style={{ backgroundColor: profile.avatarColor }}
                >
                  {profile.displayName.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:inline text-sm font-bold">{profile.displayName}</span>
              </Link>
            ) : (
              <button
                onClick={() => setSignInOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-bold text-sm hover-elevate transition-all"
                data-testid="button-signin"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Drawer */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            data-testid="overlay-menu"
          />
          <aside
            id="explorisity-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed top-0 left-0 z-[70] h-full w-[320px] max-w-[85vw] bg-background border-r border-border shadow-2xl overflow-y-auto animate-in slide-in-from-left duration-200"
          >
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 flex items-center justify-center shadow-lg">
                  <Compass className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <div className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600">
                  Explorisity
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Close menu"
                data-testid="button-menu-close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {profile && (
              <Link
                href="/profile"
                className="flex items-center gap-3 p-4 mx-3 mt-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 border border-border/60 hover-elevate"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-black"
                  style={{ backgroundColor: profile.avatarColor }}
                >
                  {profile.displayName.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">{profile.displayName}</div>
                  <div className="text-xs text-muted-foreground truncate">@{profile.username}</div>
                </div>
                <User className="w-4 h-4 text-muted-foreground" />
              </Link>
            )}

            <div className="p-3">
              {groups.map((group) => (
                <div key={group} className="mb-4">
                  <div className="px-3 py-2 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{group}</div>
                  {NAV_LINKS.filter((l) => l.group === group).map((link) => {
                    const Icon = link.icon;
                    const isActive = location === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                          isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                        )}
                        data-testid={`menu-link-${link.href}`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              ))}

              <div className="border-t border-border my-3" />

              {profile ? (
                <button
                  onClick={() => {
                    if (confirm("Sign out and clear your local profile?")) {
                      setProfile(null);
                      setMenuOpen(false);
                      navigate("/");
                    }
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-all w-full"
                  data-testid="menu-signout"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              ) : (
                <button
                  onClick={() => { setMenuOpen(false); setSignInOpen(true); }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold text-primary-foreground bg-primary w-full hover-elevate"
                  data-testid="menu-signin"
                >
                  <LogIn className="w-4 h-4" /> Sign In
                </button>
              )}

              <div className="mt-6 px-3 py-3 rounded-xl bg-muted/40 text-xs text-muted-foreground">
                Got feedback? Email us at <a href="mailto:xjuju2k22@gmail.com" className="text-primary hover:underline">xjuju2k22@gmail.com</a>
              </div>
            </div>
          </aside>
        </>
      )}

      {/* Sign-in modal */}
      {signInOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSignInOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="signin-title"
            className="bg-card border border-border rounded-3xl p-8 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground mb-4 shadow-lg">
              <LogIn className="w-7 h-7" />
            </div>
            <h2 id="signin-title" className="text-2xl font-black mb-1">Sign in to Explorisity</h2>
            <p className="text-sm text-muted-foreground mb-5">Pick a username to follow schools, save comparisons, and connect with other students. No password required — your profile stays in your browser.</p>
            <input
              autoFocus
              value={signInName}
              onChange={(e) => setSignInName(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSignIn(); if (e.key === "Escape") setSignInOpen(false); }}
              placeholder="Username"
              className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm mb-3"
              data-testid="input-nav-signin-username"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSignIn}
                disabled={!signInName.trim()}
                className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover-elevate disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                data-testid="button-nav-signin-submit"
              >
                Sign In
              </button>
              <button
                onClick={() => setSignInOpen(false)}
                className="px-5 py-3 rounded-xl bg-muted text-foreground font-bold hover-elevate"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
