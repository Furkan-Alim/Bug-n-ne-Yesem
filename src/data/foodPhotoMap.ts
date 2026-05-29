import { FOOD_IMAGE_BY_ID } from "./foodImagesById";

/** Kırık görselde kullanılacak nötr yedek (lahmacun değil) */
export const DEFAULT_FOOD_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Meal_icon.svg/512px-Meal_icon.svg.png";

/**
 * Her yemek id'sine sabit Commons görseli.
 * Güncelle: node scripts/build-image-map.mjs
 */
export function foodImageUrl(_name: string, _cuisineId: string, id?: string): string {
  if (id && FOOD_IMAGE_BY_ID[id]) return FOOD_IMAGE_BY_ID[id];
  return DEFAULT_FOOD_IMAGE;
}

/** Yalnızca aynı yemeğin URL'si; hepsini lahmacuna çevirme yok */
export function foodImageFallbacks(_name: string, _cuisineId: string, id?: string): string[] {
  return [foodImageUrl(_name, _cuisineId, id)];
}
