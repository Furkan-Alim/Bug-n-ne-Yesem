import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FOODS } from "../data/foods";
import { AppShell } from "../components/Layout";
import { useAuth } from "../context/AuthContext";

/** Tam URL — çift çözünürlük + jpg; kırılırsa sıradaki URL */
type HeroTile = { alt: string; src: string; fallback: string; more?: readonly string[] };

const HERO_TILES: readonly HeroTile[] = [
  {
    alt: "Taco",
    src: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    fallback:
      "https://images.unsplash.com/photo-1565299585323-381571c368a9?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    more: [
      "https://images.unsplash.com/photo-1563379916-e01f49fa8818?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    ],
  },
  {
    alt: "Cheeseburger",
    src: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    fallback:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    more: [
      "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
      "https://images.unsplash.com/photo-1568901346375-7c39189b3fcc?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    ],
  },
  {
    alt: "Pizza",
    src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    fallback:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    more: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    ],
  },
  {
    alt: "Tiramisu",
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    fallback:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    more: [
      "https://images.unsplash.com/photo-1571877227200-a0d98e3d185f?auto=format&fit=crop&w=1200&h=1200&q=90&fm=jpg",
    ],
  },
];

function HeroFoodImage({ tile }: { tile: HeroTile }) {
  const urls = [tile.src, tile.fallback, ...(tile.more ?? [])];
  const [ix, setIx] = useState(0);
  const safe = Math.min(ix, urls.length - 1);
  return (
    <img
      src={urls[safe]}
      alt={tile.alt}
      onError={() => setIx((i) => Math.min(i + 1, urls.length - 1))}
      className="h-full w-full object-cover saturate-[1.12] contrast-[1.03] transition duration-700 ease-out motion-safe:animate-hero-drift motion-reduce:animate-none group-hover:scale-110 group-hover:saturate-[1.22]"
      loading="eager"
      decoding="async"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

function HeroFloatingBadge() {
  return (
    <div className="absolute -left-1 top-5 z-10 flex max-w-[260px] items-start gap-2.5 rounded-2xl bg-white/95 p-3 pr-3 shadow-lg ring-1 ring-orange-100/90 backdrop-blur-sm sm:left-2 sm:top-8">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-accent shadow-sm ring-2 ring-white/50">
        <span className="text-sm text-white drop-shadow" aria-hidden>
          🍴
        </span>
      </span>
      <p className="text-xs font-bold leading-snug text-slate-800">
        Şimdi öneri aldı <span className="text-accent">1.248</span> kişi
      </p>
    </div>
  );
}

export function HomePage() {
  const nav = useNavigate();
  const { user } = useAuth();
  const foodCount = FOODS.length;

  const goBasla = () => {
    if (!user) {
      nav("/giris", { state: { from: "/basla" } });
      return;
    }
    nav("/basla");
  };

  const onRandom = () => {
    if (!user) {
      nav("/giris", { state: { from: "/sonuc", randomAfterLogin: true } });
      return;
    }
    nav("/sonuc", { state: { random: true } });
  };

  return (
    <AppShell headerVariant="hero">
      <section className="relative overflow-hidden bg-gradient-to-b from-cream2 via-cream to-cream2">
        <div
          className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-orange-200/50 to-amber-100/30 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-16 bottom-24 h-64 w-64 rounded-full bg-gradient-to-tr from-accent/15 to-orange-200/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-white/80 px-3 py-1 text-xs font-bold text-accent shadow-sm">
              ✨ Akıllı Yemek Öneri Sistemi
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
              Bugün ne <span className="text-accent">yesen ki?</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
              Birkaç soruya cevap ver, sana tam uygun yemekleri önerelim. Beğendiğine tıkla;
              Yemeksepeti ve Trendyol Go&apos;da seçtiğin yemeği doğrudan aratmaya gider; Getir Yemek
              araması da aynı şekilde açılır.
            </p>
            <p className="mt-3 max-w-lg text-sm font-medium text-slate-500">
              Ana sayfa herkese açık. Sihirbaza &quot;Hadi Başlayalım&quot; ile devam etmek için giriş
              gerekir.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={goBasla}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-8 py-3.5 text-base font-bold text-white shadow-float transition hover:-translate-y-0.5 hover:bg-orange-600"
              >
                Hadi Başlayalım <span aria-hidden>→</span>
              </button>
              <button
                type="button"
                onClick={onRandom}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-accent/25 bg-white px-6 py-3.5 text-base font-bold text-accent shadow-sm transition hover:border-accent/40 hover:bg-orange-50/50"
              >
                🎲 Rastgele Seç
              </button>
            </div>
            <div className="mt-10 flex flex-wrap gap-8 text-sm font-bold text-slate-800">
              <span className="inline-flex items-center gap-2">
                <span className="text-lg" aria-hidden>
                  🔥
                </span>
                {foodCount}+ Yemek
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-lg" aria-hidden>
                  ❤️
                </span>
                Sana Özel
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-lg" aria-hidden>
                  ⏱️
                </span>
                30 Saniye
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <HeroFloatingBadge />
            <div className="relative rounded-[1.75rem] bg-gradient-to-br from-white via-orange-50/40 to-amber-50/50 p-3 shadow-[0_20px_50px_rgba(255,107,0,0.12)] ring-1 ring-orange-200/40 sm:p-4">
              <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,200,150,0.35),transparent_55%)]" />
              <div className="relative grid grid-cols-2 gap-2.5 sm:gap-3">
                {HERO_TILES.map((tile) => (
                  <div
                    key={tile.alt}
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)] ring-2 ring-white/80 transition duration-500 hover:-translate-y-1 hover:ring-orange-200/90 hover:shadow-[0_18px_40px_rgba(255,107,0,0.22)]"
                  >
                    <span
                      className="absolute left-2 top-2 z-10 rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-sm"
                      aria-hidden
                    >
                      {tile.alt}
                    </span>
                    <span
                      className="pointer-events-none absolute -right-6 -top-6 z-[1] h-24 w-24 rounded-full bg-gradient-to-br from-accent/25 to-transparent opacity-70"
                      aria-hidden
                    />
                    <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-orange-100/50 to-slate-100/80">
                      <HeroFoodImage tile={tile} />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/10" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-orange-500/10 to-transparent opacity-60" />
                    </div>
                  </div>
                ))}
              </div>
              <p className="relative mt-3 text-center text-[11px] font-semibold uppercase tracking-wider text-accent/80">
                ✦ Lezzet seçkisi ✦
              </p>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
