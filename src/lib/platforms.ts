/**
 * Harici platform arama linkleri.
 * Tercih: <a href target="_blank"> + pano kopyası (popup engeli önleme).
 */

import type { WizardAnswers } from "../types";

export type DeliveryPlatform = "getir" | "trendyol" | "yemeksepeti";

/**
 * Y — kök + query: https://www.yemeksepeti.com/?query=Cheeseburger
 */
export function yemeksepetiSearchUrl(query: string): string {
  const raw = query.trim();
  if (!raw) return "https://www.yemeksepeti.com/";
  const q = encodeURIComponent(raw);
  return `https://www.yemeksepeti.com/?query=${q}`;
}

/**
 * Getir Yemek — vitrin + arama.
 */
export function getirSearchUrl(query: string): string {
  const raw = query.trim();
  const q = encodeURIComponent(raw);
  return `https://getir.com/yemek?q=${q}&search=${q}`;
}

/**
 * Trendyol Go — arama: https://tgoyemek.com/arama?searchQuery=Cheeseburger
 * @see https://tgoyemek.com/arama?searchQuery=Cheeseburger
 */
export function trendyolGoSearchUrl(query: string): string {
  const raw = query.trim();
  const q = encodeURIComponent(raw);
  return `https://tgoyemek.com/arama?searchQuery=${q}`;
}

export function deliverySearchQuery(foodName: string, answers: WizardAnswers | null): string {
  let s = foodName.trim();
  if (!s) return s;
  if (!answers) return s;
  if (answers.diet === "vegan") s += " vegan";
  else if (answers.diet === "vegetarian") s += " vejetaryen";
  else if (answers.diet === "gluten_free") s += " glutensiz";
  return s;
}

export function platformSearchUrl(platform: DeliveryPlatform, query: string): string {
  const q = query.trim();
  switch (platform) {
    case "getir":
      if (!q) return "";
      return getirSearchUrl(q);
    case "trendyol":
      if (!q) return "";
      return trendyolGoSearchUrl(q);
    case "yemeksepeti":
      return yemeksepetiSearchUrl(q);
  }
}

export async function copyFoodName(name: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(name);
    return true;
  } catch {
    return false;
  }
}

export function openDeliveryPlatformSync(
  foodName: string,
  platform: DeliveryPlatform,
  answers: WizardAnswers | null,
): void {
  const query = deliverySearchQuery(foodName, answers);
  const searchText = (query || foodName.trim()).trim();
  const url = platformSearchUrl(platform, searchText);
  if (!url) return;
  const w = window.open(url, "_blank", "noopener,noreferrer");
  void copyFoodName(searchText || foodName.trim());
  if (!w || w.closed) {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
}
