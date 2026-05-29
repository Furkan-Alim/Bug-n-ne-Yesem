/**
 * Yemek id → doğrulanmış Commons thumb URL.
 * Çalıştır: node scripts/build-image-map.mjs
 */
import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Commons dosya adları — yanlış Menemen.jpg (şehir) yerine yemek fotoğrafları */
const F = {
  lahmacun: "Lahmacun.jpg",
  manti: "Manti.jpg",
  adanaKebab: "Adana_kebab.jpg",
  iskender: "Iskender_kebap.jpg",
  donerDurum: "Dürüm Döner.jpg",
  donerPlate: "Doner kebab, Istanbul, Turkey.JPG",
  cigKofte: "Çiğ Köfte.jpg",
  borek: "Sigara Börek.jpg",
  borekPlate: "Various böreks in Turkey.jpg",
  gozleme: "Gözleme.JPG",
  menemen: "Turkish egg dish Menemen.jpg",
  sucukEgg: "Sucuklu yumurta.jpg",
  kunefe: "Kunefe.jpg",
  baklava: "Baklava.jpg",
  sutlac: "Sutlac.jpg",
  kokorec: "Kokoreç.jpg",
  asure: "Aşure (cropped).jpg",
  gullac: "Güllaç.jpg",
  lokma: "Lokma.jpg",
  revani: "Revani (dessert).jpg",
  soup: "Mercimek çorbası.jpg",
  tarhana: "Tarhana soup.jpg",
  pilav: "Turkish rice pilaf.jpg",
  imamBayildi: "İmam bayıldı.jpg",
  kofte: "Kofte.jpg",
  icliKofte: "İçli köfte.jpg",
  hamsi: "Hamsi tava.jpg",
  fish: "Grilled salmon.jpg",
  pizza: "Margherita pizza.jpg",
  pasta: "Spaghetti alla carbonara.jpg",
  burger: "Cheeseburger.jpg",
  sushi: "Sushi platter.jpg",
  ramen: "Ramen.jpg",
  taco: "Tacos.jpg",
  salad: "Greek salad.jpg",
  dessert: "Tiramisu.jpg",
  cacik: "Cacik.jpg",
  dolma: "Dolma.jpg",
  piyaz: "Piyaz (salad).jpg",
  kisir: "Kisir.jpg",
  tantuni: "Tantuni.jpg",
  profiterol: "Profiterol.jpg",
  muhallebi: "Muhallebi.jpg",
};

const ALT = {
  menemen: ["Menemen in pan.jpg", "Menemen with bread.jpg"],
  asure: ["Aşure (1) (cropped).JPG", "Turkish tea and ashure.jpg"],
  sucukEgg: ["Turkish sucuk.jpg", "Menemen in pan.jpg"],
  gullac: ["Gullac.jpg"],
  lokma: ["Lokma (dessert).jpg"],
  kofte: ["Köfte.jpg", "Turkish meatballs.jpg"],
  hamsi: ["Fried anchovies.jpg"],
  tantuni: ["Dürüm Döner.jpg"],
  icliKofte: ["Kibbeh.jpg"],
};

async function resolveFile(fileName, retries = 3) {
  const title = encodeURIComponent(`File:${fileName}`);
  const api =
    `https://commons.wikimedia.org/w/api.php?action=query&titles=${title}` +
    `&prop=imageinfo&iiprop=url&iiurlwidth=960&format=json&origin=*`;
  for (let i = 0; i < retries; i++) {
    const res = await fetch(api);
    const text = await res.text();
    if (text.startsWith("You are making")) {
      await sleep(3000 * (i + 1));
      continue;
    }
    try {
      const json = JSON.parse(text);
      const page = Object.values(json.query?.pages ?? {})[0];
      if (page?.missing !== undefined) return null;
      const info = page?.imageinfo?.[0];
      return info?.thumburl || info?.url || null;
    } catch {
      await sleep(2000);
    }
  }
  return null;
}

async function resolveBatch(fileNames) {
  const chunk = fileNames.slice(0, 40);
  const titles = chunk.map((f) => encodeURIComponent(`File:${f}`)).join("|");
  const api =
    `https://commons.wikimedia.org/w/api.php?action=query&titles=${titles}` +
    `&prop=imageinfo&iiprop=url&iiurlwidth=960&format=json&origin=*`;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(api);
    const text = await res.text();
    if (text.startsWith("You are making")) {
      await sleep(4000 * (attempt + 1));
      continue;
    }
    const json = JSON.parse(text);
    const out = {};
    for (const page of Object.values(json.query?.pages ?? {})) {
      if (page.missing !== undefined) continue;
      const name = (page.title || "").replace(/^File:/, "");
      const info = page.imageinfo?.[0];
      out[name] = info?.thumburl || info?.url || null;
    }
    return out;
  }
  return {};
}

const RULES = [
  [/aşure/i, "asure"],
  [/çiğ köfte|mercimek köfte/i, "cigKofte"],
  [/lahmacun/i, "lahmacun"],
  [/tantuni/i, "tantuni"],
  [/döner dürüm|dürüm/i, "donerDurum"],
  [/tavuk döner/i, "donerPlate"],
  [/et döner|döner tabak/i, "donerPlate"],
  [/iskender/i, "iskender"],
  [/adana|urfa kebap|cağ kebap|testi kebap|beyti|sac kavurma|çökertme|sultan kebap|patlıcan kebap/i, "adanaKebab"],
  [/şiş tavuk|tavuk şiş|tavuk güveç|tavuk sote/i, "adanaKebab"],
  [/kebap|kebab|şiş/i, "adanaKebab"],
  [/mantı|yağlama/i, "manti"],
  [/künefe/i, "kunefe"],
  [/güllaç/i, "gullac"],
  [/lokma/i, "lokma"],
  [/revani|kazandibi|muhallebi|sütlaç|fırın sütlaç/i, "sutlac"],
  [/baklava|profiterol|mozaik|magnolia|sufle|trileçe|waffle|helva|süt burger/i, "baklava"],
  [/menemen/i, "menemen"],
  [/sucuklu|pastırma|kaymak/i, "sucukEgg"],
  [/gözleme/i, "gozleme"],
  [/börek|sigara börek|su böreği|çiğ börek/i, "borek"],
  [/pide|etli ekmek|kaşarlı pide|sucuklu pide|kıymalı pide/i, "lahmacun"],
  [/tarhana/i, "tarhana"],
  [/çorba|yayla|işkembe|ezogelin|paça|düğün çorbası/i, "soup"],
  [/karnıyarık|imam bayıldı|musakka|hünkar|ali nazik|beğendi|patlıcan|mücver|kabak dolma|karnabahar/i, "imamBayildi"],
  [/fasulye|barbunya|pilaki|nohut|enginar|dolma/i, "soup"],
  [/pilav|bulgur|kumpir|perde pilav|kuymak|mıhlama/i, "pilav"],
  [/kokoreç/i, "kokorec"],
  [/içli köfte/i, "icliKofte"],
  [/köfte|ciğer|sote/i, "kofte"],
  [/kısır/i, "kisir"],
  [/piyaz/i, "piyaz"],
  [/cacık|yoğurtlu/i, "cacik"],
  [/hamsi|midye|balık|levrek|somon|buğulama/i, "hamsi"],
  [/pizza/i, "pizza"],
  [/makarna|pasta|spagetti|carbonara|risotto|gnocchi|linguine|alfredo|bolognese/i, "pasta"],
  [/burger|hot dog|sandviç/i, "burger"],
  [/sushi|nigiri|roll/i, "sushi"],
  [/ramen|pho|bibimbap|pad thai|dim sum|teriyaki|katsu|noodle/i, "ramen"],
  [/taco|burrito|nacho|quesadilla|enchilada|churros/i, "taco"],
  [/salata|salad|poke|quinoa|bowl/i, "salad"],
  [/tiramisu|cheesecake|puding/i, "dessert"],
];

const ID_OVERRIDE = {
  "7": "lahmacun",
  "9": "menemen",
  "10": "sucukEgg",
  "11": "borek",
  "39": "cigKofte",
  "41": "kokorec",
  "48": "donerDurum",
  "55": "gozleme",
  "85": "donerDurum",
  "93": "kokorec",
  "102": "asure",
  "108": "menemen",
  "139": "donerPlate",
  "151": "lahmacun",
  "162": "asure",
  "226": "baklava",
  "227": "kunefe",
  "229": "dessert",
  "230": "dessert",
  "231": "dessert",
  "232": "dessert",
  "234": "dessert",
  "235": "kunefe",
  "246": "iskender",
  "247": "donerPlate",
};

function parseFoods() {
  const foods = [];
  for (const file of [
    "src/data/foods.ts",
    "src/data/turkishFoodsExtra.ts",
    "src/data/turkishFoodsBatch2.ts",
    "src/data/turkishFoodsBatch3.ts",
  ]) {
    try {
      const src = readFileSync(join(root, file), "utf8");
      const re = /mk(?:Turk)?\(\s*"(\d+)"\s*,\s*"([^"]+)"/g;
      let m;
      while ((m = re.exec(src))) foods.push({ id: m[1], name: m[2] });
    } catch {
      /* dosya henüz yok */
    }
  }
  return foods;
}

function resolveName(name) {
  for (const [re, key] of RULES) {
    if (re.test(name)) return key;
  }
  return "lahmacun";
}

async function main() {
  console.log("Commons görselleri çözülüyor...");
  const cache = {};
  const allFiles = [...new Set([...Object.values(F), ...Object.values(ALT).flat()])];

  for (let i = 0; i < allFiles.length; i += 15) {
    const batch = allFiles.slice(i, i + 15);
    await sleep(i === 0 ? 500 : 2500);
    const resolved = await resolveBatch(batch);
    for (const [name, url] of Object.entries(resolved)) {
      if (url) cache[name] = url;
    }
    process.stdout.write(".");
  }
  console.log("\n");

  for (const [key, primary] of Object.entries(F)) {
    if (cache[primary]) continue;
    for (const alt of ALT[key] ?? []) {
      if (cache[alt]) {
        cache[primary] = cache[alt];
        console.log(`  alt: ${key} → ${alt}`);
        break;
      }
    }
    if (!cache[primary]) {
      await sleep(2000);
      cache[primary] = (await resolveFile(primary)) ?? "";
      if (!cache[primary]) console.warn(`  UYARI: ${key} (${primary})`);
    }
  }

  const fallback = cache["Lahmacun.jpg"] || "";
  const foods = parseFoods();
  const map = {};
  for (const { id, name } of foods) {
    const key = ID_OVERRIDE[id] ?? resolveName(name);
    const fileName = F[key];
    map[id] = cache[fileName] || cache[F[key]] || fallback;
  }

  const lines = Object.entries(map)
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .map(([id, url]) => `  "${id}": ${JSON.stringify(url)},`);

  const out = `/** Doğrulanmış Commons thumb URL (scripts/build-image-map.mjs) */\nexport const FOOD_IMAGE_BY_ID: Record<string, string> = {\n${lines.join("\n")}\n};\n`;
  writeFileSync(join(root, "src/data/foodImagesById.ts"), out);
  const ok = Object.values(map).filter((u) => u && u !== fallback).length;
  console.log(`OK ${foods.length} yemek, ${ok} benzersiz görsel`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
