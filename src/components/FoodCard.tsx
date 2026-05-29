import { useMemo } from "react";

import { FLAVOR_LABELS, type Food } from "../types";

import { foodImageUrl } from "../data/foodPhotoMap";

import { useFavorites } from "../context/FavoritesContext";



const flavorEmoji: Record<string, string> = {

  sweet: "🍰",

  salty: "🧂",

  spicy: "🌶️",

  rich: "🧈",

  refreshing: "🥗",

};



export function FoodCard({

  food,

  onSelect,

  matchPercent,

}: {

  food: Food;

  onSelect: (f: Food) => void;

  /** Sihirbazlı modda liste içi uyum yüzdesi */

  matchPercent?: number | null;

}) {

  const { isFavorite, toggleFavorite } = useFavorites();

  const fav = isFavorite(food.id);

  const imgSrc = useMemo(

    () => foodImageUrl(food.name, food.cuisine, food.id),

    [food.name, food.cuisine, food.id],

  );



  return (

    <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-lg">

      <div className="relative">

        <button

          type="button"

          onClick={() => onSelect(food)}

          className="relative block w-full overflow-hidden text-left"

        >

          <img

            src={imgSrc}

            alt={food.name}

            onError={(e) => {

              const el = e.currentTarget;

              if (!el.dataset.fallback) {

                el.dataset.fallback = "1";

                el.src =

                  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Meal_icon.svg/512px-Meal_icon.svg.png";

              }

            }}

            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"

            loading="lazy"

            decoding="async"

            referrerPolicy="no-referrer-when-downgrade"

          />

          {matchPercent != null ? (

            <span className="absolute right-3 top-12 flex items-center gap-1 rounded-full bg-emerald-600/92 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-md backdrop-blur">

              %{matchPercent} uyum

            </span>

          ) : null}

          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">

            <span aria-hidden>🔥</span>

            {food.calories} kcal

          </span>

          <span className="absolute bottom-3 left-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-white shadow-sm">

            {food.label}

          </span>

        </button>

        <button

          type="button"

          onClick={(e) => {

            e.preventDefault();

            e.stopPropagation();

            toggleFavorite(food.id);

          }}

          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full shadow-md ring-1 ring-white/80 transition ${

            fav ? "bg-rose-500 text-white" : "bg-white/95 text-slate-600 hover:text-rose-500"

          }`}

          aria-label={fav ? "Favorilerden çıkar" : "Favorilere ekle"}

        >

          ♥

        </button>

      </div>

      <div className="flex flex-1 flex-col p-4 pt-3">

        <button type="button" onClick={() => onSelect(food)} className="text-left">

          <div className="flex flex-wrap items-center gap-2">

            <h3 className="text-lg font-bold text-slate-900">{food.name}</h3>

            {food.healthyChoice ? (

              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-800">

                Sağlıklı öneri

              </span>

            ) : null}

          </div>

          <p className="mt-1 line-clamp-2 text-sm text-slate-600">{food.description}</p>

        </button>

        <div className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-xs leading-snug text-slate-600">

          <span className="font-semibold text-slate-800">

            P ~{food.proteinG} g · K ~{food.carbsG} g · Y ~{food.fatG} g

          </span>

          <span className="mx-1.5 text-slate-400">·</span>

          <span>Lif ~{food.fiberG} g</span>

        </div>

        <p className="mt-2 line-clamp-2 text-xs text-slate-500">{food.nutritionNote}</p>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">

          <span>⏱ {food.prepMinutes} dk</span>

          {food.flavors.slice(0, 3).map((fl) => (

            <span

              key={fl}

              className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600"

            >

              {flavorEmoji[fl] ?? "✨"} {FLAVOR_LABELS[fl]}

            </span>

          ))}

        </div>

      </div>

    </article>

  );

}


