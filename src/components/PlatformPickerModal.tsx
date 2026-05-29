import { useEffect, useState } from "react";
import type { Food, WizardAnswers } from "../types";
import { foodImageUrl } from "../data/foodPhotoMap";
import {
  copyFoodName,
  deliverySearchQuery,
  platformSearchUrl,
} from "../lib/platforms";

export function PlatformPickerModal({
  food,
  answers,
  onClose,
}: {
  food: Food;
  answers: WizardAnswers | null;
  onClose: () => void;
}) {
  const [hint, setHint] = useState<string | null>(null);
  const preview = deliverySearchQuery(food.name, answers);

  const ysUrl = platformSearchUrl("yemeksepeti", preview);
  const getirUrl = platformSearchUrl("getir", preview);
  const tyGoUrl = platformSearchUrl("trendyol", preview);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const onLinkClick = (label: string) => {
    void copyFoodName(preview);
    setHint(`“${preview}” panoya yazıldı; ${label} yeni sekmede açıldı.`);
    window.setTimeout(() => setHint(null), 4500);
  };

  const linkClass =
    "flex w-full items-center gap-4 rounded-2xl p-4 text-left text-white shadow-md transition hover:opacity-[0.97] hover:brightness-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal
      aria-labelledby="platform-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-md ring-1 ring-slate-200/80 transition hover:bg-white"
          aria-label="Kapat"
        >
          ✕
        </button>
        <div className="relative h-44 w-full overflow-hidden sm:h-48">
          <img
            src={foodImageUrl(food.name, food.cuisine, food.id)}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute bottom-3 left-4 right-14 text-white">
            <p className="text-xs font-medium opacity-90">Nereden sipariş?</p>
            <h2 id="platform-modal-title" className="text-2xl font-extrabold leading-tight">
              {food.name}
            </h2>
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          <div className="rounded-2xl border border-amber-100 bg-amber-50/90 p-4 text-sm text-amber-950">
            <strong>Arama terimi:</strong>{" "}
            <span className="font-mono text-[13px] font-semibold">{preview}</span>
            <p className="mt-2 text-amber-900/90">
              <strong>Yemeksepeti:</strong> Seçilen terim <code className="text-xs">?query=…</code> ile{" "}
              arama açılır. <strong>Getir Yemek / Trendyol Go:</strong> Arama bağlantısı aynı terimle
              gider. Olursa{" "}
              <kbd className="rounded border border-amber-200 bg-white px-1 font-mono text-xs">
                Ctrl+V
              </kbd>
              .
            </p>
          </div>

          {hint ? (
            <p className="text-center text-sm font-medium text-emerald-700">{hint}</p>
          ) : null}

          <div className="flex flex-col gap-3">
            <a
              href={ysUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onLinkClick("Yemeksepeti")}
              className={`${linkClass} border border-rose-100 bg-gradient-to-r from-rose-500 to-orange-500`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 text-2xl">
                🛵
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold">Yemeksepeti</span>
                <span className="text-sm text-white/90">Aramayı aç →</span>
              </span>
              <span className="text-xl opacity-90">↗</span>
            </a>

            <a
              href={getirUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onLinkClick("Getir Yemek")}
              className={`${linkClass} border border-violet-100 bg-gradient-to-r from-violet-600 to-indigo-600`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 text-2xl">
                🏍️
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold">Getir Yemek</span>
                <span className="text-sm text-white/90">Aramayı aç →</span>
              </span>
              <span className="text-xl opacity-90">↗</span>
            </a>

            <a
              href={tyGoUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onLinkClick("Trendyol Go")}
              className={`${linkClass} border border-orange-100 bg-gradient-to-r from-orange-500 to-amber-500`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 text-2xl">
                ⚡
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold">Trendyol Go</span>
                <span className="text-sm text-white/90">Aramayı aç →</span>
              </span>
              <span className="text-xl opacity-90">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
