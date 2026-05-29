import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function IconHome({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5Z" />
    </svg>
  );
}
function IconHeart({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}
function IconChart({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 19V5M10 19v-6M16 19V9M22 19v-9" />
    </svg>
  );
}

export function Logo({ compact }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-accent shadow-sm">
        <span className="relative block h-4 w-4 text-white">
          <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 rotate-45 rounded bg-white" />
          <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 -rotate-45 rounded bg-white" />
        </span>
      </span>
      <span
        className={`font-extrabold tracking-tight text-accent ${compact ? "text-base" : "text-lg"}`}
      >
        Ne Yesem?
      </span>
    </Link>
  );
}

export function AppHeader({ variant = "light" }: { variant?: "light" | "hero" }) {
  const { user, logout } = useAuth();

  const navCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-orange-50 text-accent"
        : variant === "hero"
          ? "text-slate-700 hover:bg-white/60"
          : "text-slate-600 hover:bg-orange-50/60"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b ${
        variant === "hero"
          ? "border-orange-100/60 bg-cream2/90 backdrop-blur-md"
          : "border-orange-100/80 bg-white/95 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6">
        <Logo />
        <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:gap-3">
          {user ? (
            <div className="flex items-center gap-2 rounded-full bg-orange-50/90 px-2 py-1 pl-3 ring-1 ring-orange-100">
              <span className="hidden max-w-[9rem] truncate text-xs font-bold text-slate-800 sm:inline">
                {user.name}
              </span>
              <button
                type="button"
                onClick={logout}
                className="rounded-full px-2.5 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-white hover:text-accent"
              >
                Çıkış
              </button>
            </div>
          ) : (
            <NavLink
              to="/giris"
              className={`rounded-full px-3 py-2 text-xs font-bold transition sm:text-sm ${
                variant === "hero"
                  ? "bg-white/80 text-accent shadow-sm ring-1 ring-orange-100 hover:bg-white"
                  : "bg-accent text-white shadow-sm hover:bg-orange-600"
              }`}
            >
              Giriş
            </NavLink>
          )}
          <nav className="flex flex-wrap items-center justify-end gap-0.5 sm:gap-1">
            <NavLink to="/" end className={navCls}>
              <IconHome />
              <span className="hidden sm:inline">Ana Sayfa</span>
            </NavLink>
            <NavLink to="/favoriler" className={navCls}>
              <IconHeart />
              <span className="hidden sm:inline">Favorilerim</span>
            </NavLink>
            <NavLink to="/istatistikler" className={navCls}>
              <IconChart />
              <span className="hidden sm:inline">İstatistikler</span>
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function AppFooter() {
  return (
    <footer className="border-t border-orange-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
        <Logo compact />
        <p>© 2026 — Akıllı Yemek Öneri Sistemi</p>
      </div>
    </footer>
  );
}

export function AppShell({
  children,
  headerVariant,
}: {
  children: React.ReactNode;
  headerVariant?: "light" | "hero";
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader variant={headerVariant} />
      <main className="flex-1">{children}</main>
      <AppFooter />
    </div>
  );
}
