const STATS_KEY = "ne-yesem:stats";

export interface AppStats {
  suggestionRuns: number;
}

export function getStats(): AppStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return { suggestionRuns: 0 };
    const p = JSON.parse(raw) as { suggestionRuns?: number };
    return { suggestionRuns: typeof p.suggestionRuns === "number" ? p.suggestionRuns : 0 };
  } catch {
    return { suggestionRuns: 0 };
  }
}

export function incrementSuggestionRuns(): void {
  try {
    const s = getStats();
    localStorage.setItem(
      STATS_KEY,
      JSON.stringify({ suggestionRuns: s.suggestionRuns + 1 }),
    );
  } catch {
    /* ignore */
  }
}
