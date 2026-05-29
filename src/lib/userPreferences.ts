import type { WizardAnswers } from "../types";
import { updateProfileName } from "./profiles";
import { supabase } from "./supabase";

export async function saveUserPreferences(
  userId: string,
  name: string,
  answers: WizardAnswers,
): Promise<void> {
  const { error } = await supabase.from("user_preferences").upsert(
    {
      user_id: userId,
      name,
      preferences: answers,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );
  if (error) throw error;
  await updateProfileName(userId, name);
}

export async function loadUserPreferences(userId: string): Promise<WizardAnswers | null> {
  const { data, error } = await supabase
    .from("user_preferences")
    .select("preferences")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  if (!data?.preferences || typeof data.preferences !== "object") return null;
  return data.preferences as WizardAnswers;
}
