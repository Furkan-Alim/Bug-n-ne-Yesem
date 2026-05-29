import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { useWizard } from "../context/WizardContext";
import { loadUserPreferences, saveUserPreferences } from "../lib/userPreferences";
import {
  CUISINE_LABELS,
  MEAL_LABELS,
  type CuisineId,
  type MealType,
} from "../types";
import { suggestMealByHour } from "../lib/mealSuggestion";

const MEALS: { id: MealType; title: string; desc: string; icon: string }[] = [
  { id: "breakfast", title: "Kahvaltı", desc: "Güne enerjik başla", icon: "🌅" },
  { id: "lunch", title: "Öğle", desc: "Güç toplama zamanı", icon: "☀️" },
  { id: "dinner", title: "Akşam", desc: "Günü taçlandır", icon: "🌙" },
  { id: "snack", title: "Atıştırmalık", desc: "Arada bir kaçamak", icon: "🍪" },
];

const HUNGERS = [
  { id: "light" as const, title: "Hafif", desc: "Küçük porsiyon yeter", emoji: "😳" },
  { id: "medium" as const, title: "Orta", desc: "Normal öğün", emoji: "😋" },
  { id: "heavy" as const, title: "Çok Aç", desc: "Büyük porsiyon", emoji: "🤪" },
];

const DIETS = [
  { id: "any" as const, label: "Fark Etmez" },
  { id: "vegetarian" as const, label: "Vejetaryen" },
  { id: "vegan" as const, label: "Vegan" },
  { id: "gluten_free" as const, label: "Glutensiz" },
];

const CUISINE_LIST = Object.keys(CUISINE_LABELS) as CuisineId[];

const BUDGETS = [
  { id: "any" as const, label: "Fark Etmez" },
  { id: "economy" as const, label: "Ekonomik" },
  { id: "medium" as const, label: "Orta" },
  { id: "premium" as const, label: "Premium" },
];

const FLAVORS = [
  { id: "sweet" as const, label: "Tatlı", icon: "🍰" },
  { id: "salty" as const, label: "Tuzlu", icon: "🧂" },
  { id: "spicy" as const, label: "Baharatlı", icon: "🌶️" },
  { id: "rich" as const, label: "Yağlı / Doyurucu", icon: "🧀" },
  { id: "refreshing" as const, label: "Ferahlatıcı", icon: "🥗" },
] as const;

function selBorder(active: boolean) {
  return active
    ? "border-2 border-accent bg-orange-50/70 shadow-md"
    : "border border-slate-200 bg-white hover:border-slate-300";
}

export function WizardPage() {
  const nav = useNavigate();
  const { user } = useAuth();
  const w = useWizard();
  const suggestedMeal = suggestMealByHour();
  const pct = Math.round(((w.step + 1) / w.totalSteps) * 100);
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    loadUserPreferences(user.id)
      .then((prefs) => {
        if (prefs) w.loadAnswers(prefs);
      })
      .catch(() => {
        /* önceki tercih yoksa veya tablo henüz yoksa sessizce devam */
      });
  }, [user?.id, w.loadAnswers]);

  const finalize = async () => {
    setSaveError("");
    if (user) {
      setSaving(true);
      try {
        await saveUserPreferences(user.id, user.name, w.answers);
      } catch {
        setSaveError("Tercihler kaydedilemedi. Yine de sonuçlara gidebilirsin.");
      }
      setSaving(false);
    }
    nav("/sonuc", { state: { fromWizard: true } });
  };

  const card = (
    <div className="rounded-[1.35rem] bg-white p-6 shadow-card ring-1 ring-orange-100 sm:p-8">
      {w.step === 0 ? (
        <>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Başlayalım</p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Hangi öğün için?
          </h2>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            ✨ Saate göre &apos;{MEAL_LABELS[suggestedMeal]}&apos; önerildi
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {MEALS.map((m) => {
              const active = w.answers.meal === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => w.setMeal(m.id)}
                  className={`flex flex-col items-start rounded-2xl p-4 text-left transition ${selBorder(active)}`}
                >
                  <span className="text-3xl">{m.icon}</span>
                  <span className="mt-2 text-lg font-bold text-slate-900">{m.title}</span>
                  <span className="mt-1 text-sm text-slate-600">{m.desc}</span>
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      {w.step === 1 ? (
        <>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            Porsiyon büyüklüğü
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Ne kadar açsın?
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {HUNGERS.map((h) => {
              const active = w.answers.hunger === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => w.setHunger(h.id)}
                  className={`flex flex-col items-center rounded-2xl p-5 text-center transition ${selBorder(active)}`}
                >
                  <span className="text-4xl">{h.emoji}</span>
                  <span className="mt-3 text-lg font-bold text-slate-900">{h.title}</span>
                  <span className="mt-1 text-sm text-slate-600">{h.desc}</span>
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      {w.step === 2 ? (
        <>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Filtreleyelim</p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Diyet kısıtın var mı?
          </h2>
          <div className="mt-6 flex flex-col gap-3">
            {DIETS.map((d) => {
              const active = w.answers.diet === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => w.setDiet(d.id)}
                  className={`rounded-2xl px-4 py-4 text-left text-base font-semibold transition ${selBorder(active)}`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      {w.step === 3 ? (
        <>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            Birden fazla seçebilirsin
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Hangi mutfaklar?
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {CUISINE_LIST.map((c) => {
              const active = w.answers.cuisines.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => w.toggleCuisine(c)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "border-2 border-accent bg-orange-50 text-accent" : "border border-slate-200 bg-white text-slate-800 hover:border-slate-300"}`}
                >
                  {CUISINE_LABELS[c]}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Hiçbirini seçmezsen tüm mutfaklar dahil olur.
          </p>
        </>
      ) : null}

      {w.step === 4 ? (
        <>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            Yaklaşık kalori hedefin
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Kalori aralığın?
          </h2>
          <div className="mt-6 text-center">
            <p className="text-4xl font-extrabold text-accent">
              {w.answers.calMin} – {w.answers.calMax}
            </p>
            <p className="text-sm text-slate-500">kalori aralığı</p>
          </div>
          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-1 flex justify-between text-sm font-medium text-slate-700">
                <span>Minimum</span>
                <span className="text-accent">{w.answers.calMin} kcal</span>
              </div>
              <input
                type="range"
                min={100}
                max={1200}
                step={10}
                value={w.answers.calMin}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  w.setCalRange(Math.min(v, w.answers.calMax - 50), w.answers.calMax);
                }}
                className="w-full accent-accent"
              />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-sm font-medium text-slate-700">
                <span>Maksimum</span>
                <span className="text-accent">{w.answers.calMax} kcal</span>
              </div>
              <input
                type="range"
                min={100}
                max={1600}
                step={10}
                value={w.answers.calMax}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  w.setCalRange(w.answers.calMin, Math.max(v, w.answers.calMin + 50));
                }}
                className="w-full accent-accent"
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              ["Hafif (200-400)", 200, 400],
              ["Dengeli (400-700)", 400, 700],
              ["Doyurucu (700-1000)", 700, 1000],
              ["Kral Gibi (1000-1500)", 1000, 1500],
            ].map(([label, mn, mx]) => (
              <button
                key={String(label)}
                type="button"
                onClick={() => w.setCalRange(mn as number, mx as number)}
                className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 sm:text-sm"
              >
                {String(label)}
              </button>
            ))}
          </div>
        </>
      ) : null}

      {w.step === 5 ? (
        <>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">Cebine göre</p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Bütçe aralığın?
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {BUDGETS.map((b) => {
              const active = w.answers.budget === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => w.setBudget(b.id)}
                  className={`rounded-2xl px-4 py-4 text-left text-base font-semibold transition ${selBorder(active)}`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      {w.step === 6 ? (
        <>
          <p className="text-xs font-bold uppercase tracking-wide text-accent">
            Birden fazla seçebilirsin
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Bugün canın ne çekiyor?
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {FLAVORS.map((fl) => {
              const active = w.answers.flavors.includes(fl.id);
              return (
                <button
                  key={fl.id}
                  type="button"
                  onClick={() => w.toggleFlavor(fl.id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${active ? "border-2 border-accent bg-orange-50 text-accent" : "border border-slate-200 bg-white text-slate-800"}`}
                >
                  <span>{fl.icon}</span>
                  {fl.label}
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-6">
        <button
          type="button"
          onClick={() => (w.step === 0 ? nav("/") : w.back())}
          className="text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          &lt; Geri
        </button>
        {w.step < 6 ? (
          <button
            type="button"
            onClick={w.next}
            className="rounded-2xl bg-accent px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-600"
          >
            İleri &gt;
          </button>
        ) : (
          <div className="flex flex-col items-end gap-2">
            {saveError ? (
              <p className="max-w-xs text-right text-xs font-medium text-rose-700">{saveError}</p>
            ) : null}
            <button
              type="button"
              onClick={() => void finalize()}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-600 disabled:opacity-60"
            >
              {saving ? "Kaydediliyor…" : "✨ Öner Bana"}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <AppShell>
      <div className="min-h-[calc(100vh-8rem)] bg-cream2 pb-12 pt-6">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-4 flex items-center justify-between text-sm font-semibold text-slate-700">
            <span>
              Adım {w.step + 1} / {w.totalSteps}
            </span>
            <span className="text-accent">{pct}% tamamlandı</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-3xl px-4 sm:px-6">{card}</div>
      </div>
    </AppShell>
  );
}
