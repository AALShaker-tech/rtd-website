#!/usr/bin/env node
/**
 * RTD image slot updater — drop real photography into a named slot:
 *
 *   npm run image -- <slot> <path-to-photo>
 *
 * Examples:
 *   npm run image -- hero-home ~/Desktop/new-hero.jpg
 *   npm run image -- gallery-royal-3 ~/Desktop/royal-interior.jpg
 *
 * Resizes, converts to WebP, and overwrites the matching file in
 * public/images/. See public/images/README.md for the slot list and ratios.
 */
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const galleries = ["executive", "royal", "classic"].flatMap((c) =>
  [1, 2, 3, 4, 5, 6].map((n) => [`gallery-${c}-${n}`, { w: 1600, h: 1000 }]),
);

const SLOTS = Object.fromEntries([
  ["hero-home", { w: 2560, h: 1440 }],
  ["og-cover", { w: 1200, h: 630 }],
  ...["executive", "royal", "classic"].flatMap((c) => [
    [`hero-${c}`, { w: 2560, h: 1200 }],
    [`card-${c}`, { w: 1200, h: 1500 }],
    ...["airport", "fullday", "intercity"].map((trip) => [`trip-${trip}-${c}`, { w: 1600, h: 1000 }]),
  ]),
  ...galleries,
]);

const [slotArg, srcArg] = process.argv.slice(2);
const usage = () => {
  console.log("Usage: npm run image -- <slot> <photo>");
  console.log("Slots:", Object.keys(SLOTS).join(", "));
  process.exit(1);
};

if (!slotArg || !srcArg) usage();
const slot = SLOTS[slotArg];
if (!slot) {
  console.error(`Unknown slot "${slotArg}".`);
  usage();
}
if (!existsSync(srcArg)) {
  console.error(`File not found: ${srcArg}`);
  process.exit(1);
}

const sharp = (await import("sharp")).default;
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images", `${slotArg}.webp`);

const meta = await sharp(srcArg).metadata();
if ((meta.width ?? 0) < slot.w) {
  console.warn(`⚠ Source is ${meta.width}px wide, slot wants ${slot.w}px — it will be upscaled.`);
}

await sharp(srcArg).rotate().resize(slot.w, slot.h, { fit: "cover" }).webp({ quality: 80 }).toFile(out);
console.log(`✓ ${path.basename(out)} (${Math.round(statSync(out).size / 1024)} KB)`);
console.log("Review locally, then commit public/images/ and push to deploy.");
