import type { Food } from "../types";
import { foodImageUrl } from "./foodPhotoMap";

function mkTurk(
  id: string,
  name: string,
  description: string,
  calories: number,
  prepMinutes: number,
  label: string,
  meals: Food["meals"],
  hunger: Food["hunger"],
  dietTags: Food["dietTags"],
  flavors: Food["flavors"],
  budget: Food["budget"],
  scoreBase = 52,
): Food {
  const rich = flavors.includes("rich");
  const fatShare = rich ? 0.4 : 0.32;
  const protShare = dietTags.includes("vegan")
    ? 0.12
    : dietTags.includes("vegetarian")
      ? 0.14
      : 0.19;
  const fatG = Math.max(6, Math.round((calories * fatShare) / 9));
  const proteinG = Math.max(8, Math.round((calories * protShare) / 4));
  let carbsG = Math.round((calories - proteinG * 4 - fatG * 9) / 4);
  if (carbsG < 12) carbsG = Math.max(12, Math.round(calories * 0.34 / 4));
  const fiberG = dietTags.length > 0 || flavors.includes("refreshing") ? 7 : 3;
  const healthyChoice =
    calories <= 520 && dietTags.length > 0 && !flavors.includes("rich");

  return {
    id,
    name,
    description,
    calories,
    prepMinutes,
    imageUrl: foodImageUrl(name, "turk", id),
    cuisine: "turk",
    label,
    meals,
    hunger,
    dietTags,
    flavors,
    budget,
    scoreBase,
    proteinG,
    carbsG,
    fatG,
    fiberG,
    nutritionNote: "Geleneksel Türk mutfağından öneri.",
    healthyChoice,
  };
}

/** 50 ek Türk yemeği (id 176–225) — geniş kalori / öğün çeşitliliği */
export const TURKISH_FOODS_BATCH2: Food[] = [
  mkTurk("176", "Kıymalı Pide (Uzun)", "Bol kıymalı fırın pide.", 720, 28, "Türk", ["lunch", "dinner"], ["medium", "heavy"], [], ["salty", "rich"], "economy"),
  mkTurk("177", "Ramazan Pidesi", "Susamlı yumuşak pide.", 340, 20, "Türk", ["breakfast", "snack"], ["light"], ["vegetarian"], ["salty", "rich"], "economy"),
  mkTurk("178", "Peynirli Poğaça", "Ev usulü peynirli poğaça.", 380, 25, "Türk", ["breakfast", "snack"], ["light", "medium"], ["vegetarian"], ["salty", "rich"], "economy"),
  mkTurk("179", "Simit & Peynir", "Susamlı simit, beyaz peynir.", 420, 5, "Türk", ["breakfast", "snack"], ["light"], ["vegetarian"], ["salty"], "economy"),
  mkTurk("180", "Kuymak (Karadeniz)", "Mısır unu, tereyağı ve kolot peynir.", 520, 18, "Türk", ["breakfast", "lunch"], ["medium"], ["vegetarian", "gluten_free"], ["rich", "salty"], "economy"),
  mkTurk("181", "Çılbır", "Sarımsaklı yoğurt üstü poşe yumurta.", 360, 15, "Türk", ["breakfast"], ["light"], ["vegetarian", "gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("182", "Kavurma & Yumurta", "Et kavurması üzerine sahanda yumurta.", 680, 25, "Türk", ["breakfast", "lunch"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("183", "Kelle Sote", "Soğanlı tavada kelle sote.", 640, 35, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("184", "Tas Kebabı", "Sebzeli kuşbaşı et güveç.", 620, 50, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("185", "Orman Kebabı", "Mantar ve etli güveç.", 580, 45, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("186", "Kuzu Tandır", "Fırında yavaş pişmiş kuzu.", 840, 120, "Türk", ["dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("187", "Kuzu Pirzola", "Izgara pirzola, köz sebze.", 780, 35, "Türk", ["dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("188", "Kuzu Şiş", "Marineli kuzu şiş, pilav.", 760, 40, "Türk", ["lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("189", "Köfte Ekmek", "Izgara köfte, domates ve turşu.", 620, 20, "Türk", ["lunch", "snack"], ["medium"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("190", "İskender (Yarım)", "Hafif porsiyon iskender.", 680, 25, "Türk", ["lunch", "dinner"], ["medium", "heavy"], [], ["salty", "rich"], "medium"),
  mkTurk("191", "Adana Kebap (Porsiyon)", "Acılı kıyma kebap, lavaş.", 740, 30, "Türk", ["lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "spicy"], "medium"),
  mkTurk("192", "Urfa Kebap", "Acısız kıyma kebap, köz domates.", 720, 30, "Türk", ["lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("193", "Alinazik Kebap", "Patlıcan beğendi üstü et.", 700, 45, "Türk", ["dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("194", "Kuzu Kapama", "Sebzeli fırın kuzu.", 820, 90, "Türk", ["dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("195", "Etli Güveç", "Patates ve etli fırın güveç.", 760, 55, "Türk", ["lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("196", "Tavuk Kanat Izgara", "Baharatlı ızgara kanat, pilav.", 640, 35, "Türk", ["lunch", "dinner", "snack"], ["medium", "heavy"], ["gluten_free"], ["salty", "spicy"], "economy"),
  mkTurk("197", "Tavuk Şinitzel", "Çıtır tavuk, patates.", 680, 25, "Türk", ["lunch", "dinner"], ["medium", "heavy"], [], ["salty", "rich"], "economy"),
  mkTurk("198", "Tavuk Sote", "Sebzeli tavuk sote, pilav.", 560, 30, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty", "refreshing"], "economy"),
  mkTurk("199", "Tavuklu Nohut", "Sulu tavuk ve nohut yemeği.", 520, 40, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty", "refreshing"], "economy"),
  mkTurk("200", "Zeytinyağlı Taze Fasulye", "Soğuk servis meze.", 220, 30, "Türk", ["lunch"], ["light"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("201", "Zeytinyağlı Biber Dolması", "Pirinçli dolma biber.", 260, 35, "Türk", ["lunch"], ["light"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("202", "Sarma (Yaprak)", "Zeytinyağlı yaprak sarma.", 280, 40, "Türk", ["lunch", "snack"], ["light"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("203", "Humus & Lavaş", "Nohut ezmesi, zeytinyağı.", 320, 10, "Türk", ["lunch", "snack"], ["light"], ["vegan", "vegetarian"], ["refreshing", "salty"], "economy"),
  mkTurk("204", "Haydari", "Sarımsaklı yoğurt mezesi.", 180, 8, "Türk", ["lunch", "snack"], ["light"], ["vegetarian", "gluten_free"], ["refreshing", "salty"], "economy"),
  mkTurk("205", "Cacık", "Salatalık ve naneli yoğurt.", 120, 5, "Türk", ["lunch", "snack"], ["light"], ["vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("206", "Kısır (Bol Yeşillik)", "Maydanozlu bulgur salatası.", 290, 15, "Türk", ["lunch", "snack"], ["light"], ["vegan", "vegetarian"], ["refreshing", "spicy"], "economy"),
  mkTurk("207", "Piyaz (Antalya)", "Tahinli beyaz fasulye salatası.", 310, 12, "Türk", ["lunch", "snack"], ["light"], ["vegan", "vegetarian", "gluten_free"], ["refreshing", "salty"], "economy"),
  mkTurk("208", "Midye Dolma (6'lı)", "Pirinçli midye dolma.", 360, 10, "Türk", ["snack", "dinner"], ["light", "medium"], [], ["salty", "rich"], "economy"),
  mkTurk("209", "Balık Ekmek", "Izgara balık, soğan salata.", 480, 15, "Türk", ["lunch", "snack"], ["medium"], ["gluten_free"], ["salty", "refreshing"], "economy"),
  mkTurk("210", "Levrek Izgara", "Zeytinyağlı ızgara levrek.", 420, 25, "Türk", ["lunch", "dinner"], ["light", "medium"], ["gluten_free"], ["refreshing", "salty"], "medium"),
  mkTurk("211", "Karides Güveç", "Domates soslu karides.", 380, 20, "Türk", ["lunch", "dinner"], ["light", "medium"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("212", "Mantı (Ev Usulü)", "Yoğurt ve sarımsaklı sos.", 540, 40, "Türk", ["lunch", "dinner"], ["medium"], [], ["salty", "rich"], "economy"),
  mkTurk("213", "Erişte (Ev Makarnası)", "Tereyağlı erişte, yoğurt.", 460, 25, "Türk", ["lunch", "dinner"], ["medium"], ["vegetarian"], ["salty", "rich"], "economy"),
  mkTurk("214", "Kuru Fasulye & Pilav", "Klasik ev yemeği tabağı.", 680, 50, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("215", "Nohutlu Pilav (Düğün)", "Tereyağlı nohutlu pilav.", 580, 40, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("216", "Etli Nohut", "Kuşbaşı etli nohut yemeği.", 640, 55, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("217", "Sebze Güveç", "Patates, kabak ve domates.", 380, 35, "Türk", ["lunch", "dinner"], ["light", "medium"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("218", "Ispanak Yemeği", "Zeytinyağlı ıspanak.", 240, 25, "Türk", ["lunch"], ["light"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("219", "Kabak Mücver", "Kızartma mücver, yoğurt.", 420, 20, "Türk", ["lunch", "snack"], ["light", "medium"], ["vegetarian"], ["salty", "rich"], "economy"),
  mkTurk("220", "Revani", "Şerbetli irmik tatlısı.", 340, 30, "Türk", ["snack"], ["light"], ["vegetarian"], ["sweet", "rich"], "economy"),
  mkTurk("221", "Kazandibi", "Karamelize sütlü tatlı.", 320, 25, "Türk", ["snack"], ["light"], ["vegetarian", "gluten_free"], ["sweet"], "economy"),
  mkTurk("222", "Muhallebi", "Sade süt tatlısı.", 280, 15, "Türk", ["snack"], ["light"], ["vegetarian", "gluten_free"], ["sweet"], "economy"),
  mkTurk("223", "Kabak Tatlısı", "Tahinli fırın kabak.", 300, 40, "Türk", ["snack"], ["light"], ["vegan", "vegetarian", "gluten_free"], ["sweet"], "economy"),
  mkTurk("224", "Tulumba Tatlısı", "Şerbetli kızartma tatlı.", 380, 20, "Türk", ["snack"], ["light"], ["vegetarian"], ["sweet", "rich"], "economy"),
  mkTurk("225", "Pişmaniye", "Tel tel un helvası.", 320, 10, "Türk", ["snack"], ["light"], ["vegetarian", "gluten_free"], ["sweet"], "economy"),
];
