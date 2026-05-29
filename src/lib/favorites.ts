import { supabase } from "./supabase";

export async function loadFavoriteIds(userId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from("user_favorites")
    .select("food_id")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r) => r.food_id).filter((id): id is string => typeof id === "string");
}

export async function addFavorite(userId: string, foodId: string): Promise<void> {
  const { error } = await supabase.from("user_favorites").insert({ user_id: userId, food_id: foodId });
  if (error && error.code !== "23505") throw error;
}

export async function removeFavorite(userId: string, foodId: string): Promise<void> {
  const { error } = await supabase
    .from("user_favorites")
    .delete()
    .eq("user_id", userId)
    .eq("food_id", foodId);
  if (error) throw error;
}

export async function syncFavoritesToCloud(userId: string, localIds: string[]): Promise<string[]> {
  const remote = await loadFavoriteIds(userId);
  if (remote.length > 0 || localIds.length === 0) return remote;
  await Promise.all(localIds.map((id) => addFavorite(userId, id)));
  return localIds;
}
