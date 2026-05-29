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
  scoreBase = 54,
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
    nutritionNote: "Türk mutfağı — geniş porsiyon / özel sunum.",
    healthyChoice,
  };
}

/** 60 ek yemek (226–285) — yüksek kalori, premium, atıştırmalık boşlukları */
export const TURKISH_FOODS_BATCH3: Food[] = [
  // Premium tatlı atıştırmalık 650–950 kcal
  mkTurk("226", "Premium Baklava Tabağı", "Antep fıstıklı karışık baklava sunumu.", 780, 15, "Türk", ["snack", "dinner"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("227", "Hatay Künefe (Büyük)", "Bol peynirli, fıstıklı sıcak künefe.", 860, 25, "Türk", ["snack", "dinner"], ["heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("228", "Kaymaklı Kadayıf", "Tereyağlı kadayıf, kaymak ve fıstık.", 820, 30, "Türk", ["snack", "dinner"], ["heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("229", "Çikolatalı Sufle", "Sıcak çikolatalı sufle, dondurma ile.", 740, 20, "Türk", ["snack", "dinner"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("230", "Trileçe (Porsiyon)", "Üç sütlü karamelize tatlı.", 720, 15, "Türk", ["snack", "dinner"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("231", "Magnolia (Büyük Kase)", "Çilekli kremalı katmanlı tatlı.", 760, 12, "Türk", ["snack"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("232", "Cheesecake Dilim (Özel)", "Frambuaz soslu New York usulü.", 710, 10, "Türk", ["snack"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("233", "Profiterol Kulesi", "Çikolata soslu büyük profiterol.", 680, 15, "Türk", ["snack", "dinner"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("234", "Waffle & Dondurma", "Belçika waffle, çikolata ve top dondurma.", 890, 12, "Türk", ["snack"], ["heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("235", "Künefe Fıstıklı Özel", "İnce tel kadayıf, bol Antep fıstığı.", 840, 22, "Türk", ["snack", "dinner"], ["heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("236", "Süt Burger (Premium)", "Islak kek, krema ve çikolata.", 750, 10, "Türk", ["snack"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),
  mkTurk("237", "Fırın Sütlaç (İki Kişilik)", "Karamelize üstlü büyük porsiyon.", 620, 40, "Türk", ["snack", "dinner"], ["medium", "heavy"], ["vegetarian", "gluten_free"], ["sweet"], "premium"),
  mkTurk("238", "Kazandibi Tabak", "Karamelize sütlü tatlı, büyük sunum.", 580, 25, "Türk", ["snack"], ["medium", "heavy"], ["vegetarian", "gluten_free"], ["sweet", "rich"], "premium"),
  mkTurk("239", "Aşure (Büyük Kase)", "Kuru meyveli geleneksel aşure.", 520, 20, "Türk", ["snack"], ["medium", "heavy"], ["vegan", "vegetarian"], ["sweet"], "premium"),
  mkTurk("240", "Lokma Tabağı (20'li)", "Şerbetli lokma paylaşımlı tabak.", 720, 18, "Türk", ["snack", "dinner"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "premium"),

  // Premium tuzlu atıştırmalık / büyük porsiyon 650–950
  mkTurk("241", "Premium Meze Tabağı", "Humus, haydari, sigara börek, zeytin.", 720, 15, "Türk", ["snack", "lunch", "dinner"], ["medium", "heavy"], ["vegetarian"], ["salty", "rich"], "premium"),
  mkTurk("242", "Karides Güveç (Büyük)", "Domates soslu jumbo karides.", 680, 25, "Türk", ["snack", "lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("243", "Izgara Köfte Tabağı", "Köfte, pilav, köz sebze.", 820, 28, "Türk", ["snack", "lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("244", "Tavuk Şiş Tabağı", "Marineli şiş, pilav ve salata.", 760, 30, "Türk", ["snack", "lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty"], "premium"),
  mkTurk("245", "Adana Kebap Menü", "Adana, lavaş, köz ve salata.", 880, 25, "Türk", ["lunch", "dinner", "snack"], ["heavy"], ["gluten_free"], ["salty", "spicy"], "premium"),
  mkTurk("246", "İskender (Tam Porsiyon)", "Tereyağlı yoğurtlu tam tabak.", 920, 22, "Türk", ["lunch", "dinner", "snack"], ["heavy"], [], ["salty", "rich"], "premium"),
  mkTurk("247", "Döner Tabağı (Premium)", "Bol et döner, pilav ve köz.", 840, 15, "Türk", ["lunch", "dinner", "snack"], ["heavy"], [], ["salty", "rich"], "premium"),
  mkTurk("248", "Kuzu Şiş Menü", "Pilav, köz ve turşu ile.", 900, 35, "Türk", ["lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("249", "Cağ Kebap Menü", "Lavaş, soğan ve köz ile.", 950, 50, "Türk", ["lunch", "dinner", "snack"], ["heavy"], [], ["salty", "rich"], "premium"),
  mkTurk("250", "Testi Kebabı (Tam)", "Kapak kırma servis, tam porsiyon.", 880, 90, "Türk", ["lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "premium"),

  // Orta bütçe — 700–1000 kcal, snack dahil
  mkTurk("251", "Kumpir (Mega)", "Bol malzemeli dev kumpir.", 780, 20, "Türk", ["snack", "lunch", "dinner"], ["heavy"], ["vegetarian"], ["salty", "rich"], "medium"),
  mkTurk("252", "Tantuni Dürüm (Çift)", "İki lavaş tantuni, acılı.", 720, 12, "Türk", ["snack", "lunch"], ["medium", "heavy"], [], ["salty", "spicy"], "medium"),
  mkTurk("253", "Kokoreç Dürüm (Bol)", "Lavaşta bol kokoreç.", 760, 15, "Türk", ["snack", "dinner"], ["heavy"], [], ["salty", "spicy", "rich"], "medium"),
  mkTurk("254", "Lahmacun (3'lü)", "Üç adet ince lahmacun.", 690, 18, "Türk", ["snack", "lunch", "dinner"], ["medium", "heavy"], [], ["salty", "spicy"], "economy"),
  mkTurk("255", "Pide (Karışık Büyük)", "Kıymalı ve kaşarlı karışık.", 820, 28, "Türk", ["lunch", "dinner", "snack"], ["heavy"], [], ["salty", "rich"], "medium"),
  mkTurk("256", "Etli Güveç (Büyük)", "Patates ve etli fırın.", 800, 55, "Türk", ["lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "medium"),
  mkTurk("257", "Hünkar Beğendi (Tam)", "Köz patlıcan ve kuşbaşı.", 740, 50, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("258", "Kuru Fasulye Tabağı", "Pilav ve turşu ile tam tabak.", 760, 45, "Türk", ["lunch", "dinner"], ["heavy"], ["gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("259", "Mantı (Büyük Porsiyon)", "Yoğurtlu sarımsaklı sos.", 680, 35, "Türk", ["lunch", "dinner", "snack"], ["medium", "heavy"], [], ["salty", "rich"], "economy"),
  mkTurk("260", "İçli Köfte (6'lı)", "Kızartma içli köfte tabağı.", 640, 30, "Türk", ["snack", "lunch", "dinner"], ["medium", "heavy"], [], ["salty", "rich"], "economy"),

  // Tatlı orta kalori — daha geniş eşleşme
  mkTurk("261", "Baklava (8 Dilim)", "Paylaşımlı baklava tabağı.", 640, 12, "Türk", ["snack", "dinner"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "medium"),
  mkTurk("262", "Künefe (Orta)", "Standart porsiyon künefe.", 580, 20, "Türk", ["snack", "dinner"], ["medium"], ["vegetarian"], ["sweet", "rich"], "medium"),
  mkTurk("263", "Güllaç (Büyük)", "Cevizli sütlü güllaç.", 480, 20, "Türk", ["snack"], ["light", "medium"], ["vegetarian", "gluten_free"], ["sweet"], "economy"),
  mkTurk("264", "Revani (Büyük Dilim)", "Şerbetli irmik, kaymak ile.", 520, 15, "Türk", ["snack"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "economy"),
  mkTurk("265", "Tulumba (Porsiyon)", "Şerbetli tulumba tabağı.", 560, 15, "Türk", ["snack"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "economy"),
  mkTurk("266", "Kabak Tatlısı (Büyük)", "Tahin ve cevizli.", 480, 35, "Türk", ["snack", "dinner"], ["medium"], ["vegan", "vegetarian", "gluten_free"], ["sweet"], "economy"),
  mkTurk("267", "İrmik Helvası (Bol)", "Dondurmalı sıcak helva.", 620, 25, "Türk", ["snack", "dinner"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "economy"),
  mkTurk("268", "Pestil Köme (Tabak)", "Cevizli sucuk ve pestil.", 540, 5, "Türk", ["snack"], ["light", "medium"], ["vegan", "vegetarian"], ["sweet"], "economy"),
  mkTurk("269", "Kaymaklı Bal (Büyük)", "Tereyağlı bol kaymak ve bal.", 520, 5, "Türk", ["breakfast", "snack"], ["medium", "heavy"], ["vegetarian", "gluten_free"], ["sweet", "rich"], "premium"),
  mkTurk("270", "Çikolatalı Mozaik Pasta", "Buzdolabı pastası dilim.", 580, 10, "Türk", ["snack"], ["medium", "heavy"], ["vegetarian"], ["sweet", "rich"], "economy"),

  // Kahvaltı / hafif — çeşitlilik
  mkTurk("271", "Serpme Kahvaltı (Mini)", "Peynir, zeytin, yumurta.", 650, 10, "Türk", ["breakfast", "snack"], ["medium", "heavy"], ["vegetarian"], ["salty", "rich"], "premium"),
  mkTurk("272", "Menemen (Büyük Tavada)", "Bol domates ve yumurta.", 480, 18, "Türk", ["breakfast", "snack", "lunch"], ["medium", "heavy"], ["vegetarian", "gluten_free"], ["salty", "rich"], "economy"),
  mkTurk("273", "Sucuklu Yumurta (Çift)", "İki kişilik sucuklu sahanda.", 680, 15, "Türk", ["breakfast", "snack"], ["medium", "heavy"], ["gluten_free"], ["salty", "rich"], "premium"),
  mkTurk("274", "Gözleme (Karışık 2'li)", "Peynirli ve kıymalı gözleme.", 720, 25, "Türk", ["breakfast", "lunch", "snack"], ["medium", "heavy"], [], ["salty", "rich"], "economy"),
  mkTurk("275", "Börek Tabağı (4'lü)", "Peynirli ve kıymalı karışık.", 700, 20, "Türk", ["breakfast", "snack", "lunch"], ["medium", "heavy"], ["vegetarian"], ["salty", "rich"], "economy"),

  // Fast food tarzı Türk — snack + yüksek kalori
  mkTurk("276", "Tavuk Döner Dürüm (Çift)", "İki büyük tavuk dürüm.", 780, 12, "Türk", ["snack", "lunch", "dinner"], ["heavy"], [], ["salty"], "economy"),
  mkTurk("277", "Et Döner Dürüm (Çift)", "Bol etli çift dürüm.", 860, 12, "Türk", ["snack", "lunch", "dinner"], ["heavy"], [], ["salty", "rich"], "medium"),
  mkTurk("278", "Patso (Mega)", "Sosis, patates ve sos.", 820, 10, "Türk", ["snack"], ["heavy"], ["vegetarian"], ["salty", "rich"], "economy"),
  mkTurk("279", "Pilavüstü Döner", "Pilav üstü bol döner.", 880, 15, "Türk", ["lunch", "dinner", "snack"], ["heavy"], [], ["salty", "rich"], "medium"),
  mkTurk("280", "Çiğ Köfte Dürüm (Mega)", "Lavaşta bol çiğ köfte.", 620, 10, "Türk", ["snack", "lunch"], ["medium", "heavy"], ["vegan", "vegetarian", "gluten_free"], ["spicy", "salty"], "economy"),

  // Deniz / özel
  mkTurk("281", "Balık Tabağı (Izgara)", "Levrek, salata ve pilav.", 720, 30, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty", "refreshing"], "premium"),
  mkTurk("282", "Hamsi Tava Menü", "Mısır unlu hamsi, pilav.", 680, 22, "Türk", ["lunch", "dinner"], ["medium", "heavy"], ["gluten_free"], ["salty"], "economy"),
  mkTurk("283", "Midye Tava (12'li)", "Kızartma midye tabağı.", 640, 15, "Türk", ["snack", "dinner"], ["medium", "heavy"], [], ["salty", "rich"], "economy"),
  mkTurk("284", "Zeytinyağlı Enginar (Büyük)", "Dolma enginar tabağı.", 380, 40, "Türk", ["lunch", "snack"], ["light", "medium"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "premium"),
  mkTurk("285", "Zeytinyağlı Sarma (8'li)", "Yaprak sarma tabağı.", 420, 35, "Türk", ["lunch", "snack"], ["light", "medium"], ["vegan", "vegetarian", "gluten_free"], ["refreshing"], "economy"),
];
