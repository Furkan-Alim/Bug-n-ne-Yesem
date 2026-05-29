import type { WizardAnswers } from "../types";
import { supabase } from "./supabase";

export type SuggestionSource = "wizard" | "random";

export interface SuggestionHistoryRow {
  id: string;
  food_ids: string[];
  source: SuggestionSource;
  preferences: WizardAnswers | null;
  created_at: string;
}

export async function logSuggestionHistory(
  userId: string,
  payload: {
    foodIds: string[];
    source: SuggestionSource;
    preferences: WizardAnswers | null;
  },
): Promise<void> {
  const { error } = await supabase.from("suggestion_history").insert({
    user_id: userId,
    food_ids: payload.foodIds,
    source: payload.source,
    preferences: payload.preferences,
  });
  if (error) throw error;
}

export async function countSuggestionHistory(userId: string): Promise<number> {
  const { count, error } = await supabase
    .from("suggestion_history")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);
  if (error) throw error;
  return count ?? 0;
}

export async function fetchRecentSuggestionHistory(
  userId: string,
  limit = 8,
): Promise<SuggestionHistoryRow[]> {
  const { data, error } = await supabase
    .from("suggestion_history")
    .select("id, food_ids, source, preferences, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as SuggestionHistoryRow[];
}
