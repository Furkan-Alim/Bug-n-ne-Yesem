import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AppShell } from "../components/Layout";
import { FoodCard } from "../components/FoodCard";
import { PlatformPickerModal } from "../components/PlatformPickerModal";
import { WizardAnswersSummary } from "../components/WizardAnswersSummary";
import { useAuth } from "../context/AuthContext";
import { FOODS } from "../data/foods";
import {
  matchCriteriaPercent,
  matchScore,
  searchFoods,
  type RelaxationKind,
} from "../lib/filterFoods";
import { logSuggestionHistory } from "../lib/suggestionHistory";
import { useWizard } from "../context/WizardContext";
import { CUISINE_LABELS, type CuisineId, type Food } from "../types";

type SortKey = "best" | "cal_asc" | "cal_desc" | "time";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i]!, a[j]!] = [a[j]!, a[i]!];
  }
  return a;
}

export function ResultsPage() {
  const location = useLocation();
  const nav = useNavigate();
  const { user } = useAuth();
  const w = useWizard();
  const historyLogged = useRef(false);
  const randomMode = Boolean(
    (location.state as { random?: boolean } | null)?.random,
  );

  const [cuisineTab, setCuisineTab] = useState<CuisineId | "all">("all");
  const [sort, setSort] = useState<SortKey>("best");
  const [healthyOnly, setHealthyOnly] = useState(false);
  const [pickerFood, setPickerFood] = useState<Food | null>(null);

  useEffect(() => {
    const fromWizard = Boolean(
      (location.state as { fromWizard?: boolean } | null)?.fromWizard,
    );
    if (randomMode || !fromWizard) return;
    const c = w.answers.cuisines;
    if (c.length === 1) setCuisineTab(c[0]!);
  }, [randomMode, location.state, w.answers.cuisines]);

  const { baseList, relaxations } = useMemo(() => {
    if (randomMode) {
      return { baseList: shuffle(FOODS).slice(0, 12), relaxations: [] as RelaxationKind[] };
    }
    const { list, relaxations: r } = searchFoods(FOODS, w.answers);
    return { baseList: list, relaxations: r };
  }, [randomMode, w.answers]);

  useEffect(() => {
    historyLogged.current = false;
  }, [location.key]);

  useEffect(() => {
    if (!user || historyLogged.current || baseList.length === 0) return;
    historyLogged.current = true;
    void logSuggestionHistory(user.id, {
      foodIds: baseList.slice(0, 8).map((f) => f.id),
      source: randomMode ? "random" : "wizard",
      preferences: randomMode ? null : w.answers,
    });
  }, [user, baseList, randomMode, w.answers, location.key]);

  /** Önce rozet filtresi, sonra mutfak sekmesi — ikisi AND. */
  const afterHealthy = useMemo(() => {
    if (!healthyOnly) return baseList;
    return baseList.filter((f) => f.healthyChoice);
  }, [baseList, healthyOnly]);

  const tabCounts = useMemo(() => {
    const m = new Map<CuisineId, number>();
    for (const f of afterHealthy) m.set(f.cuisine, (m.get(f.cuisine) ?? 0) + 1);
    return m;
  }, [afterHealthy]);

  const filtered = useMemo(() => {
    const list =
      cuisineTab === "all"
        ? afterHealthy
        : afterHealthy.filter((f) => f.cuisine === cuisineTab);
    const a = w.answers;
    const scored = [...list];
    if (sort === "best" && !randomMode) {
      scored.sort((x, y) => matchScore(y, a) - matchScore(x, a));
    } else if (sort === "cal_asc") {
      scored.sort((x, y) => x.calories - y.calories);
    } else if (sort === "cal_desc") {
      scored.sort((x, y) => y.calories - x.calories);
    } else if (sort === "time") {
      scored.sort((x, y) => x.prepMinutes - y.prepMinutes);
    }
    return scored;
  }, [afterHealthy, cuisineTab, sort, randomMode, w.answers]);

  const healthyAvailable = useMemo(
    () => baseList.filter((f) => f.healthyChoice).length,
    [baseList],
  );

  const matchById = useMemo(() => {
    const m = new Map<string, number | null>();
    if (randomMode || !w.answers.meal) {
      for (const f of filtered) m.set(f.id, null);
      return m;
    }
    for (const f of filtered) {
      m.set(f.id, matchCriteriaPercent(f, w.answers, relaxations));
    }
    return m;
  }, [filtered, randomMode, w.answers]);

  const restart = () => {
    w.reset();
    nav("/basla");
  };

  return (
    <AppShell>
      <div className="min-h-screen bg-cream pb-14 pt-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-accent">
                Sana Özel
              </span>
              <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {filtered.length} yemek önerimiz var
              </h1>
              <p className="mt-2 max-w-2xl leading-relaxed text-slate-600">
                Kartlara tıkla; Yemeksepeti ana sayfası, Getir araması veya Trendyol Go restoran linki.
                Sihirbaz diyet tercihin varsa arama metnine eklenir.
              </p>
            </div>
            <button
              type="button"
              onClick={restart}
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
            >
              🔄 Baştan Başla
            </button>
          </div>

          <div className="mt-6">
            <WizardAnswersSummary answers={w.answers} randomMode={randomMode} />
          </div>

          {!randomMode && relaxations.length > 0 ? (
            <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950">
              Tam eşleşme az olduğu için sonuçlar biraz genişletildi:{" "}
              {relaxations.includes("flavors") ? "tat profili" : null}
              {relaxations.includes("budget") ? (relaxations.includes("flavors") ? ", " : "") + "bütçe" : null}
              {relaxations.includes("hunger") ? (relaxations.length > 1 ? ", " : "") + "porsiyon" : null}
              {relaxations.includes("meal") ? (relaxations.length > 1 ? ", " : "") + "öğün tipi" : null}
              {relaxations.includes("calorie_margin")
                ? (relaxations.length > 1 ? ", " : "") + "kalori (genişletildi)"
                : null}
              {relaxations.includes("nearest")
                ? (relaxations.length > 1 ? ", " : "") + "en yakın eşleşme"
                : null}
              . Kalori aralığın mümkün olduğunca korundu.
            </p>
          ) : null}

          {!randomMode && baseList.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-900">
              {w.answers.calMin}–{w.answers.calMax} kcal ve seçtiğin öğün/mutfak için yemek
              bulunamadı. Kalori aralığını genişlet, mutfak sayısını azalt veya öğün tipini
              değiştirmeyi dene.
            </p>
          ) : null}

          <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-card ring-1 ring-orange-100 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-sm font-bold text-slate-700">🔽 Filtre</span>
              <button
                type="button"
                onClick={() => setCuisineTab("all")}
                className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                  cuisineTab === "all"
                    ? "bg-accent text-white"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                }`}
              >
                Tümü ({afterHealthy.length})
              </button>
              {[...tabCounts.entries()]
                .sort((a, b) => b[1] - a[1])
                .map(([c, n]) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCuisineTab(c)}
                    className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                      cuisineTab === c
                        ? "bg-accent text-white"
                        : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                    }`}
                  >
                    {CUISINE_LABELS[c]} ({n})
                  </button>
                ))}
              <button
                type="button"
                onClick={() => setHealthyOnly((v) => !v)}
                className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                  healthyOnly
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "border border-emerald-200 bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100"
                }`}
                title="Yalnızca ‘sağlıklı öneri’ rozeti taşıyan yemekler"
              >
                🥗 Rozetli sağlıklı ({healthyAvailable})
              </button>
            </div>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span aria-hidden>↕️</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
              >
                <option value="best">En Uygun</option>
                <option value="cal_asc">Kalori (Artan)</option>
                <option value="cal_desc">Kalori (Azalan)</option>
                <option value="time">En Hızlı Hazır</option>
              </select>
            </label>
          </div>

          {healthyOnly && healthyAvailable === 0 ? (
            <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm font-medium text-amber-950">
              Bu öneri listesinde sağlıklı rozetli yemek yok. Farklı kalori veya mutfak seçerek
              sihirbazı tekrar dene veya aşağıdan rozeti kapat.
            </p>
          ) : null}

          {filtered.length === 0 ? (
            <p className="mt-10 text-center text-slate-600">
              Bu bileşime uygun sonuç yok.{" "}
              <button type="button" className="font-bold text-accent underline" onClick={restart}>
                Sihirbazdan tekrar dene
              </button>{" "}
              veya mutfak / sağlıklı filtresini genişlet.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((f) => (
                <FoodCard
                  key={f.id}
                  food={f}
                  matchPercent={matchById.get(f.id) ?? null}
                  onSelect={setPickerFood}
                />
              ))}
            </div>
          )}

          <p className="mt-10 text-center text-sm text-slate-500">
            Ana sayfaya dönmek için{" "}
            <Link className="font-semibold text-accent underline" to="/">
              tıkla
            </Link>
            .
          </p>
        </div>
      </div>
      {pickerFood ? (
        <PlatformPickerModal
          food={pickerFood}
          answers={randomMode ? null : w.answers}
          onClose={() => setPickerFood(null)}
        />
      ) : null}
    </AppShell>
  );
}
