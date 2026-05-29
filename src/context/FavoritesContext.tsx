import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "./AuthContext";
import { addFavorite, removeFavorite, syncFavoritesToCloud } from "../lib/favorites";
import type { Food } from "../types";

const LS_KEY = "ne-yesem:favorites";

function loadLocalIds(): string[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const p = JSON.parse(raw) as unknown;
    return Array.isArray(p) ? p.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

interface FavCtx {
  favoriteIds: Set<string>;
  favoritesLoading: boolean;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  favoriteFoods: Food[];
}

const Ctx = createContext<FavCtx | null>(null);

export function FavoritesProvider({
  children,
  allFoods,
}: {
  children: ReactNode;
  allFoods: Food[];
}) {
  const { user } = useAuth();
  const [ids, setIds] = useState<string[]>([]);
  const [favoritesLoading, setFavoritesLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setIds([]);
      return;
    }

    let cancelled = false;
    setFavoritesLoading(true);
    const local = loadLocalIds();

    syncFavoritesToCloud(user.id, local)
      .then((merged) => {
        if (!cancelled) setIds(merged);
      })
      .catch(() => {
        if (!cancelled) setIds(local);
      })
      .finally(() => {
        if (!cancelled) setFavoritesLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const toggleFavorite = useCallback(
    (id: string) => {
      if (!user) return;

      setIds((prev) => {
        const has = prev.includes(id);
        const next = has ? prev.filter((x) => x !== id) : [...prev, id];
        void (has ? removeFavorite(user.id, id) : addFavorite(user.id, id)).catch(() => {
          setIds(prev);
        });
        return next;
      });
    },
    [user],
  );

  const favoriteIds = useMemo(() => new Set(ids), [ids]);

  const isFavorite = useCallback(
    (id: string) => favoriteIds.has(id),
    [favoriteIds],
  );

  const favoriteFoods = useMemo(() => {
    const m = new Map(allFoods.map((f) => [f.id, f]));
    return ids.map((i) => m.get(i)).filter((f): f is Food => Boolean(f));
  }, [allFoods, ids]);

  const v = useMemo(
    () => ({
      favoriteIds,
      favoritesLoading,
      toggleFavorite,
      isFavorite,
      favoriteFoods,
    }),
    [favoriteIds, favoritesLoading, toggleFavorite, isFavorite, favoriteFoods],
  );

  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export function useFavorites(): FavCtx {
  const x = useContext(Ctx);
  if (!x) throw new Error("useFavorites outside provider");
  return x;
}
