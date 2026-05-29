/**
 * Commons'ta yemek adına göre görsel arar, foodImagesById.ts üretir.
 * Çalıştır: node scripts/generate-food-images.mjs
 */
import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function parseFoodsFromSource() {
  const foods = [];
  for (const file of ["src/data/foods.ts", "src/data/turkishFoodsExtra.ts"]) {
    const src = readFileSync(join(root, file), "utf8");
    const re = /mk(?:Turk)?\(\s*"(\d+)"\s*,\s*"([^"]+)"/g;
    let m;
    while ((m = re.exec(src))) {
      foods.push({ id: m[1], name: m[2] });
    }
  }
  return foods;
}

async function commonsImage(searchTerm) {
  const q = encodeURIComponent(`${searchTerm} Turkish food dish`);
  const url =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search` +
    `&gssearch=${q}&gsnamespace=6&gslimit=3&prop=imageinfo&iiprop=url` +
    `&iiurlwidth=960&format=json&origin=*`;
  const res = await fetch(url);
  const json = await res.json();
  const pages = json.query?.pages;
  if (!pages) return null;
  for (const p of Object.values(pages)) {
    const info = p.imageinfo?.[0];
    const u = info?.thumburl || info?.url;
    if (u && !/logo|icon|map|building|flag|coat|location/i.test(u + (p.title || ""))) {
      return u;
    }
  }
  return null;
}

const MANUAL = {
  "7": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Lahmacun.jpg/960px-Lahmacun.jpg",
  "11": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Adana_kebab.jpg/960px-Adana_kebab.jpg",
  "39": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/%C3%87i%C4%9F_K%C3%B6fte.jpg/960px-%C3%87i%C4%9F_K%C3%B6fte.jpg",
  "48": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Adana_kebab.jpg/960px-Adana_kebab.jpg",
  "85": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Lahmacun.jpg/960px-Lahmacun.jpg",
  "139": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Adana_kebab.jpg/960px-Adana_kebab.jpg",
};

async function main() {
  const foods = parseFoodsFromSource();
  const map = { ...MANUAL };
  console.log(`Toplam ${foods.length} yemek, görsel aranıyor...`);

  for (const { id, name } of foods) {
    if (map[id]) continue;
    try {
      const img = await commonsImage(name);
      map[id] = img || "";
      console.log(id, name, img ? "OK" : "—");
    } catch (e) {
      map[id] = "";
      console.log(id, name, "ERR");
    }
    await new Promise((r) => setTimeout(r, 1100));
  }

  const fallback =
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Lahmacun.jpg/960px-Lahmacun.jpg";
  const lines = Object.entries(map)
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .map(([id, url]) => `  "${id}": ${JSON.stringify(url || fallback)},`);

  const out = `/** Otomatik üretildi — scripts/generate-food-images.mjs */\nexport const FOOD_IMAGE_BY_ID: Record<string, string> = {\n${lines.join("\n")}\n};\n`;
  writeFileSync(join(root, "src/data/foodImagesById.ts"), out);
  console.log("Yazıldı: src/data/foodImagesById.ts");
}

main();
