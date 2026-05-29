import { useEffect, useMemo, useState } from "react";
import { AppShell } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { FOODS } from "../data/foods";
import {
  countSuggestionHistory,
  fetchRecentSuggestionHistory,
  type SuggestionHistoryRow,
} from "../lib/suggestionHistory";
import { CUISINE_LABELS, type CuisineId } from "../types";

function formatWhen(iso: string): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function foodNames(ids: string[]): string {
  const names = ids
    .map((id) => FOODS.find((f) => f.id === id)?.name)
    .filter(Boolean) as string[];
  if (names.length === 0) return "—";
  if (names.length <= 2) return names.join(", ");
  return `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
}

export function StatisticsPage() {
  const { user } = useAuth();
  const { favoriteIds } = useFavorites();
  const [runs, setRuns] = useState(0);
  const [history, setHistory] = useState<SuggestionHistoryRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setRuns(0);
      setHistory([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    Promise.all([countSuggestionHistory(user.id), fetchRecentSuggestionHistory(user.id, 6)])
      .then(([count, rows]) => {
        if (cancelled) return;
        setRuns(count);
        setHistory(rows);
      })
      .catch(() => {
        if (!cancelled) {
          setRuns(0);
          setHistory([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const byCuisine = useMemo(() => {
    const m = new Map<CuisineId, number>();
    favoriteIds.forEach((id) => {
      const f = FOODS.find((x) => x.id === id);
      if (!f) return;
      m.set(f.cuisine, (m.get(f.cuisine) ?? 0) + 1);
    });
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [favoriteIds]);

  const avgCalFavorites = useMemo(() => {
    const list = [...favoriteIds]
      .map((id) => FOODS.find((x) => x.id === id))
      .filter(Boolean) as typeof FOODS;
    if (!list.length) return null;
    return Math.round(list.reduce((s, f) => s + f.calories, 0) / list.length);
  }, [favoriteIds]);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <span className="text-xs font-bold uppercase tracking-wide text-accent">
          İstatistikler
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Özet</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Favoriler ve öneri geçmişin Supabase hesabında saklanır; giriş yaptığın her cihazda
          senkron görünür.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-orange-100">
            <p className="text-sm font-medium text-slate-500">Veri tabanı</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">{FOODS.length}</p>
            <p className="mt-1 text-sm text-slate-600">yemek çeşidi</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-orange-100">
            <p className="text-sm font-medium text-slate-500">Öneri geçmişi</p>
            <p className="mt-2 text-3xl font-extrabold text-accent">
              {loading ? "…" : runs}
            </p>
            <p className="mt-1 text-sm text-slate-600">kez sonuç sayfası açıldı</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-orange-100">
            <p className="text-sm font-medium text-slate-500">Favoriler</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">{favoriteIds.size}</p>
            <p className="mt-1 text-sm text-slate-600">
              {avgCalFavorites != null
                ? `Ort. ${avgCalFavorites} kcal`
                : "Henüz favori yok"}
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-white p-6 shadow-card ring-1 ring-orange-100">
          <h2 className="text-lg font-bold text-slate-900">Son öneriler</h2>
          {loading ? (
            <p className="mt-4 text-slate-600">Yükleniyor…</p>
          ) : history.length === 0 ? (
            <p className="mt-4 text-slate-600">
              Henüz kayıt yok. Sihirbaz veya rastgele öneri ile sonuç sayfasına git.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {history.map((row) => (
                <li key={row.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{foodNames(row.food_ids)}</p>
                    <p className="text-sm text-slate-500">
                      {row.source === "random" ? "Rastgele öneri" : "Sihirbaz önerisi"}
                    </p>
                  </div>
                  <time className="text-sm font-medium text-slate-600">
                    {formatWhen(row.created_at)}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-10 rounded-3xl bg-white p-6 shadow-card ring-1 ring-orange-100">
          <h2 className="text-lg font-bold text-slate-900">Favorilerde mutfak dağılımı</h2>
          {byCuisine.length === 0 ? (
            <p className="mt-4 text-slate-600">Favori ekleyince burada liste göreceksin.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {byCuisine.map(([c, n]) => (
                <li key={c} className="flex items-center gap-3">
                  <span className="w-36 shrink-0 font-semibold text-slate-800">
                    {CUISINE_LABELS[c]}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{
                        width: `${Math.min(100, (n / byCuisine[0][1]) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="w-8 text-right text-sm font-bold text-slate-700">{n}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AppShell>
  );
}
