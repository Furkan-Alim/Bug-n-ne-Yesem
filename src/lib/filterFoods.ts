import type { Food, WizardAnswers } from "../types";

export type RelaxationKind =
  | "flavors"
  | "hunger"
  | "budget"
  | "calorie_margin"
  | "meal"
  | "nearest";

export interface FoodSearchResult {
  list: Food[];
  relaxations: RelaxationKind[];
}

interface FilterOpts {
  ignoreFlavors?: boolean;
  relaxHunger?: boolean;
  relaxBudget?: boolean;
  relaxMeal?: boolean;
  calorieMarginRatio?: number;
}

function dietMatches(food: Food, diet: NonNullable<WizardAnswers["diet"]>): boolean {
  if (diet === "any") return true;
  if (diet === "vegetarian")
    return food.dietTags.includes("vegetarian") || food.dietTags.includes("vegan");
  return food.dietTags.includes(diet);
}

function cuisineMatches(food: Food, cuisines: WizardAnswers["cuisines"]): boolean {
  if (cuisines.length === 0) return true;
  return cuisines.includes(food.cuisine);
}

function flavorMatches(food: Food, flavors: WizardAnswers["flavors"]): boolean {
  if (flavors.length === 0) return true;
  return flavors.some((f) => food.flavors.includes(f));
}

function budgetMatches(
  food: Food,
  budget: NonNullable<WizardAnswers["budget"]>,
): boolean {
  if (budget === "any") return true;
  return food.budget === budget;
}

function budgetMatchesRelaxed(
  food: Food,
  budget: NonNullable<WizardAnswers["budget"]>,
): boolean {
  if (budgetMatches(food, budget)) return true;
  if (budget === "medium") return food.budget === "economy" || food.budget === "premium";
  if (budget === "economy") return food.budget === "medium";
  if (budget === "premium") return food.budget === "medium";
  return false;
}

function hungerMatches(food: Food, hunger: NonNullable<WizardAnswers["hunger"]>): boolean {
  return food.hunger.includes(hunger);
}

function hungerMatchesRelaxed(
  food: Food,
  hunger: NonNullable<WizardAnswers["hunger"]>,
  calMin: number,
  calMax: number,
): boolean {
  if (hungerMatches(food, hunger)) return true;
  const span = calMax - calMin;
  if (hunger === "heavy") {
    return (
      food.hunger.includes("medium") &&
      food.calories >= calMin + Math.max(60, span * 0.2)
    );
  }
  if (hunger === "light") {
    return (
      food.hunger.includes("medium") &&
      food.calories <= calMax - Math.max(60, span * 0.2)
    );
  }
  if (hunger === "medium") {
    return food.hunger.includes("light") || food.hunger.includes("heavy");
  }
  return false;
}

function mealMatches(food: Food, meal: NonNullable<WizardAnswers["meal"]>): boolean {
  return food.meals.includes(meal);
}

/** Atıştırmalık + yüksek kalori → öğle/akşam tabakları da kabul */
function mealMatchesRelaxed(
  food: Food,
  meal: NonNullable<WizardAnswers["meal"]>,
  calMin: number,
  calMax: number,
): boolean {
  if (mealMatches(food, meal)) return true;
  const mid = (calMin + calMax) / 2;

  if (meal === "snack") {
    const bigSnack =
      food.meals.includes("lunch") ||
      food.meals.includes("dinner") ||
      food.meals.includes("breakfast");
    return bigSnack && food.calories >= calMin * 0.85 && food.calories <= calMax * 1.1;
  }
  if (meal === "breakfast") {
    return (
      (food.meals.includes("snack") || food.meals.includes("lunch")) &&
      food.calories <= calMax + 120
    );
  }
  if (meal === "lunch" || meal === "dinner") {
    return (
      food.meals.includes("snack") &&
      food.calories >= mid - 150 &&
      food.calories <= mid + 200
    );
  }
  return false;
}

export function calorieInRange(food: Food, min: number, max: number): boolean {
  return food.calories >= min && food.calories <= max;
}

function calorieMatches(
  food: Food,
  min: number,
  max: number,
  marginRatio: number,
): boolean {
  if (marginRatio <= 0) return calorieInRange(food, min, max);
  const pad = Math.max(50, Math.round((max - min) * marginRatio));
  return food.calories >= min - pad && food.calories <= max + pad;
}

function wizardComplete(a: WizardAnswers): boolean {
  return Boolean(a.meal && a.hunger && a.diet && a.budget);
}

function filterWithOptions(foods: Food[], a: WizardAnswers, opts: FilterOpts): Food[] {
  if (!wizardComplete(a)) return [];

  const flavors = opts.ignoreFlavors ? [] : a.flavors;
  const margin = opts.calorieMarginRatio ?? 0;

  return foods.filter((f) => {
    const mealOk = opts.relaxMeal
      ? mealMatchesRelaxed(f, a.meal!, a.calMin, a.calMax) || mealMatches(f, a.meal!)
      : mealMatches(f, a.meal!);
    if (!mealOk) return false;
    if (!dietMatches(f, a.diet!)) return false;
    if (!cuisineMatches(f, a.cuisines)) return false;
    if (!flavorMatches(f, flavors)) return false;
    if (!calorieMatches(f, a.calMin, a.calMax, margin)) return false;

    const hungerOk = opts.relaxHunger
      ? hungerMatchesRelaxed(f, a.hunger!, a.calMin, a.calMax)
      : hungerMatches(f, a.hunger!);
    if (!hungerOk) return false;

    const budgetOk = opts.relaxBudget
      ? budgetMatchesRelaxed(f, a.budget!)
      : budgetMatches(f, a.budget!);
    if (!budgetOk) return false;

    return true;
  });
}

/** Tam eşleşme */
export function filterFoods(foods: Food[], a: WizardAnswers): Food[] {
  return filterWithOptions(foods, a, {});
}

function proximityScore(food: Food, a: WizardAnswers): number {
  let s = food.scoreBase;
  if (a.meal && (mealMatches(food, a.meal) || mealMatchesRelaxed(food, a.meal, a.calMin, a.calMax)))
    s += 25;
  if (a.hunger && (hungerMatches(food, a.hunger) || hungerMatchesRelaxed(food, a.hunger, a.calMin, a.calMax)))
    s += 18;
  if (dietMatches(food, a.diet!)) s += 15;
  if (budgetMatches(food, a.budget!) || budgetMatchesRelaxed(food, a.budget!)) s += 10;
  if (a.flavors.length === 0 || flavorMatches(food, a.flavors)) s += 12;
  if (a.cuisines.length === 0 || cuisineMatches(food, a.cuisines)) s += 8;
  if (calorieInRange(food, a.calMin, a.calMax)) s += 22;
  else if (calorieMatches(food, a.calMin, a.calMax, 0.25)) s += 10;
  const mid = (a.calMin + a.calMax) / 2;
  s -= Math.abs(food.calories - mid) / 100;
  return s;
}

function findNearestMatches(foods: Food[], a: WizardAnswers, limit = 16): Food[] {
  const pool = foods.filter(
    (f) =>
      dietMatches(f, a.diet!) &&
      (a.cuisines.length === 0 || cuisineMatches(f, a.cuisines)) &&
      calorieMatches(f, a.calMin, a.calMax, 0.3),
  );
  const scored = (pool.length > 0 ? pool : foods.filter((f) => dietMatches(f, a.diet!)))
    .map((f) => ({ f, s: proximityScore(f, a) }))
    .sort((x, y) => y.s - x.s);
  return scored.slice(0, limit).map((x) => x.f);
}

/** Sihirbaz: katmanlı gevşetme + en yakın eşleşme yedek */
export function searchFoods(foods: Food[], a: WizardAnswers): FoodSearchResult {
  if (!wizardComplete(a)) return { list: [], relaxations: [] };

  const tries: { opts: FilterOpts; kind?: RelaxationKind }[] = [
    { opts: {} },
    { opts: { ignoreFlavors: true }, kind: "flavors" },
    { opts: { ignoreFlavors: true, relaxBudget: true }, kind: "budget" },
    {
      opts: { ignoreFlavors: true, relaxHunger: true, relaxBudget: true },
      kind: "hunger",
    },
    {
      opts: {
        ignoreFlavors: true,
        relaxHunger: true,
        relaxBudget: true,
        calorieMarginRatio: 0.12,
      },
      kind: "calorie_margin",
    },
    {
      opts: {
        ignoreFlavors: true,
        relaxMeal: true,
        relaxHunger: true,
        relaxBudget: true,
        calorieMarginRatio: 0.18,
      },
      kind: "meal",
    },
    {
      opts: {
        ignoreFlavors: true,
        relaxMeal: true,
        relaxHunger: true,
        relaxBudget: true,
        calorieMarginRatio: 0.25,
      },
      kind: "calorie_margin",
    },
  ];

  const relaxations: RelaxationKind[] = [];
  const seen = new Set<string>();
  let list: Food[] = [];

  for (const step of tries) {
    const batch = filterWithOptions(foods, a, step.opts);
    if (batch.length === 0) continue;
    if (step.kind && !relaxations.includes(step.kind)) relaxations.push(step.kind);
    for (const f of batch) {
      if (!seen.has(f.id)) {
        seen.add(f.id);
        list.push(f);
      }
    }
    if (list.length >= 20) break;
  }

  if (list.length === 0) {
    list = findNearestMatches(foods, a, 16);
    if (list.length > 0) relaxations.push("nearest");
  }

  if (list.length === 0) return { list: [], relaxations };

  list.sort((x, y) => matchScore(y, a) - matchScore(x, a));
  return { list: list.slice(0, 24), relaxations };
}

export function matchScore(food: Food, a: WizardAnswers): number {
  let s = food.scoreBase;
  if (a.meal && food.meals.includes(a.meal)) s += 12;
  if (a.hunger && food.hunger.includes(a.hunger)) s += 8;
  if (a.flavors.length && a.flavors.some((f) => food.flavors.includes(f))) s += 6;
  if (a.cuisines.length && a.cuisines.includes(food.cuisine)) s += 5;
  const mid = (a.calMin + a.calMax) / 2;
  s -= Math.abs(food.calories - mid) / 80;
  return s;
}

export function matchCriteriaPercent(
  food: Food,
  a: WizardAnswers,
  relaxations: RelaxationKind[] = [],
): number | null {
  if (!wizardComplete(a)) return null;

  const strictCal = calorieInRange(food, a.calMin, a.calMax);
  const softCal =
    !strictCal &&
    (relaxations.includes("calorie_margin") || relaxations.includes("nearest")) &&
    calorieMatches(food, a.calMin, a.calMax, relaxations.includes("nearest") ? 0.3 : 0.25);

  if (!strictCal && !softCal) return 0;

  let earned = 0;
  const mealOk =
    mealMatches(food, a.meal!) ||
    (relaxations.includes("meal") &&
      mealMatchesRelaxed(food, a.meal!, a.calMin, a.calMax));
  if (mealOk) earned += relaxations.includes("meal") && !mealMatches(food, a.meal!) ? 14 : 22;

  if (
    hungerMatches(food, a.hunger!) ||
    (relaxations.includes("hunger") &&
      hungerMatchesRelaxed(food, a.hunger!, a.calMin, a.calMax))
  ) {
    earned += relaxations.includes("hunger") && !hungerMatches(food, a.hunger!) ? 12 : 18;
  }
  if (dietMatches(food, a.diet!)) earned += 18;
  if (
    budgetMatches(food, a.budget!) ||
    (relaxations.includes("budget") && budgetMatchesRelaxed(food, a.budget!))
  ) {
    earned += relaxations.includes("budget") && !budgetMatches(food, a.budget!) ? 8 : 12;
  }
  earned += strictCal ? 20 : 12;
  if (a.cuisines.length === 0 || cuisineMatches(food, a.cuisines)) earned += 5;
  const flavorsOk =
    a.flavors.length === 0 ||
    flavorMatches(food, a.flavors) ||
    relaxations.includes("flavors") ||
    relaxations.includes("nearest");
  if (flavorsOk) earned += relaxations.includes("flavors") && a.flavors.length > 0 ? 3 : 5;

  return Math.min(100, Math.round(earned));
}

/** @deprecated searchFoods kullan */
export function filterFoodsWithoutFlavors(foods: Food[], a: WizardAnswers): Food[] {
  return filterWithOptions(foods, a, { ignoreFlavors: true });
}

export function matchPercentInList(food: Food, a: WizardAnswers, _list: Food[]): number | null {
  return matchCriteriaPercent(food, a);
}
