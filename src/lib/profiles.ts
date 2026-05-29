import { supabase } from "./supabase";

export async function ensureProfile(userId: string, name: string): Promise<void> {
  const { error } = await supabase.from("profiles").upsert(
    {
      id: userId,
      name: name.trim(),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );
  if (error) throw error;
}

export async function getProfileName(userId: string): Promise<string | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("name")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  const n = data?.name;
  return typeof n === "string" && n.trim() ? n.trim() : null;
}

export async function updateProfileName(userId: string, name: string): Promise<void> {
  await ensureProfile(userId, name);
}
