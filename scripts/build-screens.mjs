// Turns the raw captures of an app release into the WebP sources the site
// imports (src/assets/screens/). The captures live in the app repo next to the
// store screenshots, so the site and the store page show the same build:
//
//   node scripts/build-screens.mjs ../load-zeta/appstore-raw/screens-1.0.15
//
// iPhone captures are 1206x2622, kept at 960px wide (a 320px frame at 3x);
// iPad captures are 2752x2064, kept at 2000px.
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const src = path.resolve(process.argv[2] || "../load-zeta/appstore-raw/screens-1.0.15");
const out = path.resolve("src/assets/screens");
fs.mkdirSync(out, { recursive: true });

const sets = [
  ["raw", "", 960, ["home", "home-dark", "load-detail", "week-open", "outstanding", "expenses", "widget-home"]],
  ["raw-ipad", "ipad-", 2000, ["home"]],
  ["raw-android", "android-", 800, ["home"]],
];
for (const [dir, prefix, width, names] of sets) {
  for (const n of names) {
    const f = path.join(out, `${prefix}${n}.webp`);
    await sharp(path.join(src, dir, `${n}.png`)).resize({ width }).webp({ quality: 90, effort: 6 }).toFile(f);
    console.log("wrote", path.relative(process.cwd(), f), `${Math.round(fs.statSync(f).size / 1024)} KB`);
  }
}
