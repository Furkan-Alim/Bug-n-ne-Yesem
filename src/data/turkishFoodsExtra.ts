import type { Food } from "../types";
import { foodImageUrl } from "./foodPhotoMap";

/** mk kopyası — sadece ek Türk yemekleri için */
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

/** 45 ek Türk yemeği (id 131–175) */
export const TURKISH_FOODS_EXTRA: Food[] = [
  mkTurk("131", "Cağ Kebabı", "Dikey şişte yavaş pişmiş et, lavaş ve soğan.", 820, 50, "Türk", ["lunch", "dinner"], ["heavy"], [], ["salty", "rich"], "premium"),
  mkTurk("132", "Testi Kebabı", "Kapak kırılarak servis edilen güveç kebabı.", 760, 90, "Türk", ["dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("133", "Sac Kavurma", "Sac üzerinde hızlı kavrulmuş et ve biber.", 740, 25, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("134", "Beyti Kebap", "Lavaşa sarılı kebap, yoğurt ve domates sos.", 780, 35, "Türk", ["lunch", "dinner"], ["heavy"], [], ["salty", "rich"], "medium"),
  mkTurk("135", "Çökertme Kebabı", "Patates üstü döner ve yoğurt sos.", 850, 30, "Türk", ["lunch", "dinner"], ["heavy"], [], ["salty", "rich"], "medium"),
  mkTurk("136", "Patlıcan Kebap", "Köz patlıcan dilimleri arasında et.", 720, 40, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("137", "Tavuk Şiş", "Marineli tavuk şiş, pilav ve köz.", 580, 28, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty"], "economy"),
  mkTurk("138", "Et Döner Tabak", "Bol et döner, pilav ve közlenmiş domates.", 720, 15, "Türk", ["lunch", "dinner"], ["medium", "heavy"], [], ["salty", "rich"], "economy"),
  mkTurk("139", "Tavuk Döner", "Tavuk döner, turşu ve hafif sos.", 620, 12, "Türk", ["lunch", "dinner", "snack"], ["medium"], [], ["salty"], "economy"),
  mkTurk("140", "Ciğer Tava", "Unsuz tavada ciğer, sumaklı soğan.", 580, 20, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty"], "economy"),
  mkTurk("141", "Tarhana Çorbası", "Mayalanmış tarhana ile kış klasiği.", 220, 25, "Türk", ["lunch", "dinner"], ["light"], ["vegetarian", "gluten_free"], ["salty", "refreshing"], "economy"),
  mkTurk("142", "Yayla Çorbası", "Yoğurtlu pirinç çorbası, nane ile.", 240, 20, "Türk", ["lunch", "dinner"], ["light"], ["vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("143", "İşkembe Çorbası", "Sarımsaklı ve sirkeli gece çorbası.", 280, 40, "Türk", ["breakfast", "lunch"], ["light", "medium"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("144", "Ezogelin Çorbası", "Bulgur ve mercimekli baharatlı çorba.", 230, 22, "Türk", ["lunch", "dinner"], ["light"], ["vegan", "vegetarian"], ["spicy", "salty"], "economy"),
  mkTurk("145", "Düğün Çorbası", "Yoğurtlu ve limonlu düğün usulü.", 260, 30, "Türk", ["lunch", "dinner"], ["light"], ["gluten_free"], ["refreshing"], "economy"),
  mkTurk("146", "Fasulye Pilaki", "Zeytinyağlı soğuk fasulye mezesi.", 210, 35, "Türk", ["lunch"], ["light"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("147", "Zeytinyağlı Enginar", "Dolma enginar, havuç ve bezelye.", 190, 40, "Türk", ["lunch"], ["light"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("148", "Su Böreği", "Kat kat yufka, peynirli ve sütlü.", 450, 35, "Türk", ["breakfast", "lunch"], ["light", "medium"], ["vegetarian"], ["salty", "rich"], "economy"),
  mkTurk("149", "Çiğ Börek", "İnce yufka, kıyma ve baharat.", 520, 30, "Türk", ["lunch", "dinner"], ["medium"], [], ["salty", "rich"], "economy"),
  mkTurk("150", "Kaşarlı Pide", "Bol kaşarlı uzun pide.", 680, 25, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["vegetarian"], ["salty", "rich"], "economy"),
  mkTurk("151", "Sucuklu Pide", "Sucuk ve yumurta ile fırın pide.", 720, 28, "Türk", ["lunch", "dinner"], ["medium", "heavy"], [], ["salty", "rich"], "economy"),
  mkTurk("152", "Kıymalı Pide (Kısa)", "Kıyma ve biberli klasik pide.", 640, 25, "Türk", ["lunch", "dinner"], ["medium"], [], ["salty", "rich"], "economy"),
  mkTurk("153", "Etli Ekmek", "Konya usulü ince hamur üstü kıyma.", 590, 22, "Türk", ["lunch", "dinner"], ["medium"], [], ["salty", "spicy"], "economy"),
  mkTurk("154", "Tavuklu Pilav", "Tereyağlı pilav üstü tavuk parçaları.", 560, 30, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("155", "Etli Nohutlu Pilav", "Nohut ve kuşbaşı ile düğün pilavı.", 640, 45, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("156", "Bulgur Pilavı", "Domatesli veya sade ev pilavı.", 320, 20, "Türk", ["lunch", "dinner"], ["light", "medium"], ["vegan", "vegetarian"], ["refreshing"], "economy"),
  mkTurk("157", "Kuymak (Mıhlama)", "Mısır unu ve peynir erimesi.", 480, 15, "Türk", ["breakfast"], ["medium"], ["vegetarian", "gluten_free"], ["rich", "salty"], "economy"),
  mkTurk("158", "İçli Köfte", "Bulgur kabuk, kıymalı iç harç.", 420, 40, "Türk", ["lunch", "dinner"], ["medium"], [], ["salty", "rich"], "economy"),
  mkTurk("159", "Musakka", "Patlıcan ve kıymalı fırın yemeği.", 540, 50, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("160", "Lokma", "Şerbetli küçük hamur topları.", 350, 25, "Türk", ["snack"], ["light"], ["vegetarian"], ["sweet", "rich"], "economy"),
  mkTurk("161", "Güllaç", "Sütlü ince yaprak, gül suyu ve ceviz.", 320, 20, "Türk", ["snack"], ["light"], ["vegetarian", "gluten_free"], ["sweet"], "economy"),
  mkTurk("162", "Aşure", "Tahıllı ve kuru meyveli geleneksel tatlı.", 360, 60, "Türk", ["snack"], ["light", "medium"], ["vegan", "vegetarian"], ["sweet"], "economy"),
  mkTurk("163", "Tavuk Güveç", "Sebzeli tavuk güveç.", 520, 45, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty", "refreshing"], "economy"),
  mkTurk("164", "Nohut Yemeği", "Zeytinyağlı veya sulu nohut.", 380, 40, "Türk", ["lunch", "dinner"], ["light", "medium"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
  mkTurk("165", "Kabak Dolması", "Kıymalı veya zeytinyağlı kabak.", 340, 35, "Türk", ["lunch", "dinner"], ["light", "medium"], ["gluten_free"], ["refreshing", "salty"], "economy"),
  mkTurk("166", "Sigara Böreği", "Peynirli çıtır sigara börek.", 380, 15, "Türk", ["snack", "lunch"], ["light"], ["vegetarian"], ["salty", "rich"], "economy"),
  mkTurk("167", "Kayseri Yağlaması", "Yağlı ve sarımsaklı mantı çeşidi.", 590, 35, "Türk", ["lunch", "dinner"], ["medium"], [], ["salty", "rich"], "economy"),
  mkTurk("168", "İnegöl Köfte", "Yumuşak köfte, piyaz ve turşu.", 650, 25, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("169", "Sultan Kebabı", "Patlıcan ve tavuk katmanlı fırın.", 680, 50, "Türk", ["dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("170", "Paça Çorbası", "Sarımsak ve limonla sabah çorbası.", 300, 55, "Türk", ["breakfast"], ["light", "medium"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("171", "Hamsi Tava", "Mısır unlu Karadeniz hamsi.", 420, 20, "Türk", ["lunch", "dinner"], ["medium"], ["gluten_free"], ["salty"], "economy"),
  mkTurk("172", "Balık Buğulama", "Sebzeli buğulama levrek.", 380, 30, "Türk", ["lunch", "dinner"], ["light", "medium"], ["gluten_free"], ["refreshing", "salty"], "economy"),
  mkTurk("173", "Hatay Künefe", "Peynirli tel kadayıf, fıstıklı.", 490, 25, "Türk", ["snack", "dinner"], ["light", "medium"], ["vegetarian"], ["sweet", "rich"], "medium"),
  mkTurk("174", "Fıstıklı Baklava", "Antep fıstığı ile ince kat.", 450, 15, "Türk", ["snack"], ["light", "medium"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("175", "Profiterol", "Çikolata soslu küçük hamur topları.", 380, 20, "Türk", ["snack"], ["light"], ["vegetarian"], ["sweet", "rich"], "economy"),
];
