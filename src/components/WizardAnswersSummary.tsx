import type { ReactNode } from "react";
import { CUISINE_LABELS, FLAVOR_LABELS, MEAL_LABELS, type WizardAnswers } from "../types";

const DIET: Record<NonNullable<WizardAnswers["diet"]>, string> = {
  any: "Fark etmez",
  vegetarian: "Vejetaryen",
  vegan: "Vegan",
  gluten_free: "Glutensiz",
};

const HUNGER: Record<NonNullable<WizardAnswers["hunger"]>, string> = {
  light: "Hafif porsiyon",
  medium: "Orta",
  heavy: "Doyurucu",
};

const BUDGET: Record<NonNullable<WizardAnswers["budget"]>, string> = {
  any: "Fark etmez",
  economy: "Ekonomik",
  medium: "Orta segment",
  premium: "Premium",
};

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-orange-100 bg-orange-50/80 px-2.5 py-1 text-xs font-semibold text-slate-800">
      {children}
    </span>
  );
}

export function WizardAnswersSummary({
  answers,
  randomMode,
}: {
  answers: WizardAnswers;
  randomMode: boolean;
}) {
  if (randomMode) {
    return (
      <div className="rounded-2xl border border-dashed border-orange-200 bg-white/70 px-4 py-3 text-sm text-slate-700">
        <span className="font-bold text-accent">Rastgele mod:</span> Sihirbaz özeti yok; listedeki
        eşleşme yüzdeleri gizlendi.
      </div>
    );
  }

  if (!answers.meal || !answers.hunger || !answers.diet || !answers.budget) return null;

  const cuisines =
    answers.cuisines.length === 0
      ? "Tüm mutfaklar"
      : answers.cuisines.map((c) => CUISINE_LABELS[c]).join(", ");

  const flavors =
    answers.flavors.length === 0
      ? "Tüm tatlar"
      : answers.flavors.map((f) => FLAVOR_LABELS[f]).join(", ");

  return (
    <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm ring-1 ring-orange-50 sm:p-5">
      <p className="text-xs font-bold uppercase tracking-wide text-accent">Seçim özeti</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Chip>
          🍽 {MEAL_LABELS[answers.meal]}
        </Chip>
        <Chip>😋 {HUNGER[answers.hunger]}</Chip>
        <Chip>🥗 {DIET[answers.diet]}</Chip>
        <Chip>💰 {BUDGET[answers.budget]}</Chip>
        <Chip>
          🔥 {answers.calMin}–{answers.calMax} kcal
        </Chip>
        <Chip>🌍 {cuisines}</Chip>
        <Chip>✨ {flavors}</Chip>
      </div>
    </div>
  );
}
