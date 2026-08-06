#!/usr/bin/env node
/**
 * Generates clearly-labelled placeholder images into public/images/ so the
 * layout can be reviewed before real photography arrives.
 *
 *   node scripts/placeholders.mjs
 */
import path from "node:path";
import { fileURLToPath } from "node:url";

const sharp = (await import("sharp")).default;
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

// Subtle per-class tint so cards are distinguishable while still "dark, cinematic".
const TINTS = {
  neutral: ["#0b0b0c", "#1c1917"],
  executive: ["#0a0f14", "#1a2530"],
  royal: ["#120d08", "#2a2013"],
  classic: ["#0a1210", "#16302b"],
};

const IMAGES = [
  { name: "hero-home", w: 2560, h: 1440, tint: "neutral", label: "HERO 16:9" },
  { name: "og-cover", w: 1200, h: 630, tint: "neutral", label: "OG 1200×630" },
  ...["executive", "royal", "classic"].flatMap((c) => [
    { name: `hero-${c}`, w: 2560, h: 1200, tint: c, label: `${c.toUpperCase()} HERO 32:15` },
    { name: `card-${c}`, w: 1200, h: 1500, tint: c, label: `${c.toUpperCase()} CARD 4:5` },
    { name: `trip-${c}`, w: 1600, h: 1000, tint: c, label: `${c.toUpperCase()} TRIP 16:10` },
    ...[1, 2, 3, 4, 5, 6].map((n) => ({
      name: `gallery-${c}-${n}`,
      w: 1600,
      h: 1000,
      tint: c,
      label: `${c.toUpperCase()} GALLERY ${n} 16:10`,
    })),
  ]),
];

const svg = ({ w, h, tint, label }) => `
<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${TINTS[tint][0]}"/>
      <stop offset="1" stop-color="${TINTS[tint][1]}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect x="${w * 0.04}" y="${h * 0.06}" width="${w * 0.92}" height="${h * 0.88}" fill="none" stroke="#6EC9BE" stroke-opacity="0.35" stroke-width="3"/>
  <text x="50%" y="50%" font-family="monospace" font-size="${Math.round(w / 28)}" fill="#6EC9BE" fill-opacity="0.6" text-anchor="middle" dominant-baseline="middle">PLACEHOLDER — ${label}</text>
</svg>`;

for (const img of IMAGES) {
  const out = path.join(outDir, `${img.name}.webp`);
  await sharp(Buffer.from(svg(img))).webp({ quality: 70 }).toFile(out);
  console.log(`✓ ${img.name}.webp (${img.w}×${img.h})`);
}
console.log(`\n${IMAGES.length} placeholders written to public/images/`);
