/** Commons dosya adından çalışan thumb URL üretir */
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

async function thumbUrl(fileTitle) {
  const titles = fileTitle.startsWith("File:") ? fileTitle : `File:${fileTitle}`;
  const u =
    `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles)}` +
    `&prop=imageinfo&iiprop=url&iiurlwidth=960&format=json&origin=*`;
  const res = await fetch(u);
  const json = await res.json();
  const page = Object.values(json.query?.pages ?? {})[0];
  if (page?.missing !== undefined) return null;
  const info = page?.imageinfo?.[0];
  return info?.thumburl || info?.url || null;
}

async function check(url) {
  try {
    const r = await fetch(url, { method: "HEAD", redirect: "follow" });
    return r.ok;
  } catch {
    return false;
  }
}

const FILES = {
  lahmacun: "Lahmacun.jpg",
  manti: "Manti.jpg",
  adanaKebab: "Adana_kebab.jpg",
  iskender: "Iskender_kebap.jpg",
  donerDurum: "Dürüm Döner.jpg",
  donerDurum2: "Dürüm and pickled vegetables.jpg",
  chickenDoner: "Two chicken döners (Дядя Дёнер).jpg",
  cigKofte: "Çiğ Köfte.jpg",
  borek: "Turkish börek.jpg",
  borek2: "Börek.jpg",
  gozleme: "Gözleme (Turkish pancake).jpg",
  gozleme2: "Gozleme.jpg",
  menemen: "Menemen.jpg",
  kunefe: "Kunefe.jpg",
  baklava: "Baklava.jpg",
  sutlac: "Sutlac.jpg",
  kokorec: "Kokoreç.jpg",
  soup: "Lentil soup with lemon.jpg",
  pilav: "Pilaf with saffron.jpg",
  imam: "Imam bayildi.jpg",
  pizza: "Margherita pizza.jpg",
  pasta: "Spaghetti alla carbonara.jpg",
  burger: "Cheeseburger.jpg",
  sushi: "Sushi platter.jpg",
  ramen: "Ramen in Japan.jpg",
  taco: "Tacos de carnitas, carne asada y al pastor.jpg",
  fish: "Grilled salmon.jpg",
  salad: "Greek salad.jpg",
  dessert: "Tiramisu.jpg",
};

async function main() {
  const out = {};
  for (const [key, file] of Object.entries(FILES)) {
    await new Promise((r) => setTimeout(r, 400));
    const url = await thumbUrl(file);
    const ok = url ? await check(url) : false;
    out[key] = { file, url, ok };
    console.log(ok ? "OK" : "FAIL", key, file, url?.slice(0, 80) ?? "");
    if (!ok && file !== FILES[key + "2"]) {
      const altKey = key + "2";
      if (FILES[altKey]) {
        await new Promise((r) => setTimeout(r, 400));
        const url2 = await thumbUrl(FILES[altKey]);
        const ok2 = url2 ? await check(url2) : false;
        if (ok2) out[key] = { file: FILES[altKey], url: url2, ok: true };
        console.log(ok2 ? "  alt OK" : "  alt FAIL", FILES[altKey]);
      }
    }
  }
  writeFileSync(
    join(__dirname, "wiki-resolved.json"),
    JSON.stringify(out, null, 2),
  );
}

main();
