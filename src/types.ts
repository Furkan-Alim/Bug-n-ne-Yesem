export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export type Hunger = "light" | "medium" | "heavy";

export type DietPref = "any" | "vegetarian" | "vegan" | "gluten_free";

export type DietTag = "vegetarian" | "vegan" | "gluten_free";

export type BudgetPref = "any" | "economy" | "medium" | "premium";

/** Mutfak anahtarları */
export type CuisineId =
  | "turk"
  | "italian"
  | "fastfood"
  | "fareast"
  | "mexican"
  | "seafood"
  | "healthy"
  | "dessert"
  | "middleeast";

export type FlavorTag = "sweet" | "salty" | "spicy" | "rich" | "refreshing";

export const FLAVOR_LABELS: Record<FlavorTag, string> = {
  sweet: "Tatlı",
  salty: "Tuzlu",
  spicy: "Baharatlı",
  rich: "Doyurucu",
  refreshing: "Ferahlatıcı",
};

export interface Food {
  id: string;
  name: string;
  description: string;
  calories: number;
  prepMinutes: number;
  imageUrl: string;
  cuisine: CuisineId;
  label: string;
  meals: MealType[];
  /** Uygun porsiyon / açlık profili */
  hunger: Hunger[];
  dietTags: DietTag[];
  flavors: FlavorTag[];
  budget: Exclude<BudgetPref, "any">;
  scoreBase: number;
  /** Tahmini makro (bilgilendirme amaçlı) */
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  /** Kısa diyet / sağlık notu */
  nutritionNote: string;
  /** Sonuçlarda “Sağlıklı” filtresi için */
  healthyChoice: boolean;
}

export interface WizardAnswers {
  meal: MealType | null;
  hunger: Hunger | null;
  diet: DietPref | null;
  cuisines: CuisineId[];
  calMin: number;
  calMax: number;
  flavors: FlavorTag[];
  budget: BudgetPref | null;
}

export const CUISINE_LABELS: Record<CuisineId, string> = {
  turk: "Türk",
  italian: "İtalyan",
  fastfood: "Fast Food",
  fareast: "Uzak Doğu",
  mexican: "Meksika",
  seafood: "Deniz Ürünleri",
  /** `healthy` mutfağı — sonuç filtresindeki 🥗 rozetinden farklı */
  healthy: "Fit menü",
  dessert: "Tatlı",
  middleeast: "Orta Doğu",
};

export const MEAL_LABELS: Record<MealType, string> = {
  breakfast: "Kahvaltı",
  lunch: "Öğle",
  dinner: "Akşam",
  snack: "Atıştırmalık",
};
