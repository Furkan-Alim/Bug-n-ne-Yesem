import type { MealType } from "../types";

/** Saate göre önerilen öğün (yerel saat) */
export function suggestMealByHour(date = new Date()): MealType {
  const h = date.getHours();
  if (h >= 5 && h < 11) return "breakfast";
  if (h >= 11 && h < 16) return "lunch";
  if (h >= 16 && h < 22) return "dinner";
  return "snack";
}
