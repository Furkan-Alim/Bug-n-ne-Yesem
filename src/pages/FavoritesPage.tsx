import type { Food } from "../types";
import { useFavorites } from "../context/FavoritesContext";
import { AppShell } from "../components/Layout";
import { FoodCard } from "../components/FoodCard";
import { PlatformPickerModal } from "../components/PlatformPickerModal";
import { useWizard } from "../context/WizardContext";
import { useState } from "react";

export function FavoritesPage() {
  const { favoriteFoods } = useFavorites();
  const w = useWizard();
  const [pickerFood, setPickerFood] = useState<Food | null>(null);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <span className="text-xs font-bold uppercase tracking-wide text-accent">
          Favorilerim
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Kaydettiğin yemekler
        </h1>
        {favoriteFoods.length === 0 ? (
          <p className="mt-6 text-slate-600">
            Henüz favori eklemedin. Önerilerde kalp ikonuna tıklayarak kaydedebilirsin.
          </p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteFoods.map((f) => (
              <FoodCard key={f.id} food={f} onSelect={setPickerFood} />
            ))}
          </div>
        )}
      </div>
      {pickerFood ? (
        <PlatformPickerModal
          food={pickerFood}
          answers={
            w.answers.meal && w.answers.hunger && w.answers.diet && w.answers.budget
              ? w.answers
              : null
          }
          onClose={() => setPickerFood(null)}
        />
      ) : null}
    </AppShell>
  );
}
