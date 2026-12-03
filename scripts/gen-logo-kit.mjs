/* SoundScript logo kit — deterministico, dal marchio REALE dell'app.
   Onda + righe + dot = stessa geometria del logo nel repo.
   Output in public/kit/. Gira: node scripts/gen-logo-kit.mjs */
import sharp from "sharp";
import { mkdirSync } from "node:fs";

mkdirSync("public/kit", { recursive: true });
const FONT = "Roboto Flex, system-ui, sans-serif";

/* ---- geometria reale del marchio (spazio 80x64) ---- */
const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const markInner = (wave, lines, dot) =>
  `<path d="M8 40 Q16 16 24 40 T40 40" fill="none" stroke="${wave}" stroke-width="7" stroke-linecap="round"/>` +
  `<path d="M48 24 H72 M48 40 H66 M48 56 H58" fill="none" stroke="${lines}" stroke-width="6" stroke-linecap="round"/>` +
  `<circle cx="72" cy="56" r="4.5" fill="${dot}"/>`;
const mark = (x, y, s, wave, lines, dot) =>
  `<g transform="translate(${x},${y}) scale(${s})">${markInner(wave, lines, dot)}</g>`;
const wordmark = (x, y, size, fill, accent) =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-weight="700" font-size="${size}" fill="${fill}" letter-spacing="-0.02em">Sound<tspan fill="${accent}">Script</tspan></text>`;
const badges = (y, fill, stroke, txt) => {
  const items = [["No account", 220], ["No server", 210], ["Works offline", 250]];
  const gap = 40, total = items.reduce((s, i) => s + i[1], 0) + gap * 2;
  let x = Math.round((1200 - total) / 2);
  return items.map(([label, w]) => {
    const g = `<rect x="${x}" y="${y}" width="${w}" height="60" rx="30" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 38}" font-family="${FONT}" font-size="28" fill="${txt}" text-anchor="middle">${label}</text>`;
    x += w + gap; return g;
  }).join("");
};
const svg = (w, h, defs, body) => `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}</svg>`;
const out = (name, w, h, defs, body) =>
  sharp(Buffer.from(svg(w, h, defs, body))).png().toFile(`public/kit/${name}`);

const BRAND = ["url(#g)", "#4f46e5", "#06b6d4"];
const DARK = ["url(#g)", "#e0e7ff", "#22d3ee"];
const WHITE = ["#ffffff", "#ffffff", "#ffffff"];
const BLACK = ["#0f172a", "#0f172a", "#0f172a"];

/* ---- marchi sciolti (trasparenti) ---- */
await out("mark-brand-512.png", 512, 410, grad("g", "#6366f1", "#06b6d4"), mark(0, 0, 6.4, ...BRAND));
await out("mark-dark-512.png", 512, 410, grad("g", "#818cf8", "#22d3ee"), mark(0, 0, 6.4, ...DARK));
await out("mark-white-512.png", 512, 410, "", mark(0, 0, 6.4, ...WHITE));
await out("mark-black-512.png", 512, 410, "", mark(0, 0, 6.4, ...BLACK));

/* ---- lockup orizzontali (trasparenti) ---- */
await out("lockup-light-1200x300.png", 1200, 300, grad("g", "#6366f1", "#06b6d4"),
  mark(40, 70, 2.5, ...BRAND) + wordmark(280, 195, 110, "#0f172a", "#4f46e5"));
await out("lockup-dark-1200x300.png", 1200, 300, grad("g", "#818cf8", "#22d3ee"),
  mark(40, 70, 2.5, ...DARK) + wordmark(280, 195, 110, "#f1f5f9", "#818cf8"));

/* ---- icone app / favicon ---- */
const iconBg = (rx) => `<rect width="512" height="512" rx="${rx}" fill="url(#g)"/>`;
await out("icon-512.png", 512, 512, grad("g", "#4f46e5", "#06b6d4"), iconBg(110) + mark(106, 136, 3.75, ...WHITE));
await out("icon-maskable-512.png", 512, 512, grad("g", "#4f46e5", "#06b6d4"), iconBg(0) + mark(156, 176, 2.5, ...WHITE));
for (const [name, size] of [["favicon-32.png", 32], ["favicon-16.png", 16], ["apple-touch-180.png", 180]]) {
  await sharp("public/kit/icon-512.png").resize(size, size).png().toFile(`public/kit/${name}`);
}

/* ---- OG / promo 1200x630 ---- */
await out("og-dark-1200x630.png", 1200, 630, grad("g", "#818cf8", "#22d3ee"),
  `<rect width="1200" height="630" fill="#0B1220"/>` +
  mark(190, 110, 2.5, ...DARK) + wordmark(430, 235, 110, "#f1f5f9", "#818cf8") +
  `<text x="600" y="410" font-family="${FONT}" font-size="42" fill="#94a3b8" text-anchor="middle">Voice notes &#8594; text + TL;DR</text>` +
  badges(505, "#0e1a2e", "#1e3a5f", "#e2e8f0"));
await out("og-light-1200x630.png", 1200, 630, grad("g", "#6366f1", "#06b6d4"),
  `<rect width="1200" height="630" fill="#f8fafc"/>` +
  mark(190, 110, 2.5, ...BRAND) + wordmark(430, 235, 110, "#0f172a", "#4f46e5") +
  `<text x="600" y="410" font-family="${FONT}" font-size="42" fill="#64748b" text-anchor="middle">Voice notes &#8594; text + TL;DR</text>` +
  badges(505, "#ffffff", "#e2e8f0", "#0f172a"));
await out("promo-light-headline-1200x630.png", 1200, 630, grad("g", "#6366f1", "#06b6d4"),
  `<rect width="1200" height="630" fill="#f8fafc"/>` +
  `<text x="600" y="180" font-family="${FONT}" font-weight="700" font-size="76" fill="#0f172a" text-anchor="middle">Stop re-listening.</text>` +
  `<text x="600" y="270" font-family="${FONT}" font-weight="700" font-size="76" fill="#0f172a" text-anchor="middle">Start reading.</text>` +
  mark(430, 360, 2.2, ...BRAND) + wordmark(640, 460, 80, "#0f172a", "#4f46e5") +
  `<text x="600" y="560" font-family="${FONT}" font-size="34" fill="#64748b" text-anchor="middle">Privacy-first voice transcription</text>`);

/* ---- story verticale + square ---- */
await out("story-1080x1920.png", 1080, 1920, grad("g", "#4f46e5", "#06b6d4"),
  `<rect width="1080" height="1920" fill="url(#g)"/>` +
  mark(340, 420, 5, ...WHITE) +
  `<text x="540" y="900" font-family="${FONT}" font-weight="700" font-size="120" fill="#ffffff" text-anchor="middle">SoundScript</text>` +
  `<text x="540" y="990" font-family="${FONT}" font-size="48" fill="#e0e7ff" text-anchor="middle">Privacy-first voice transcription</text>` +
  `<text x="540" y="1500" font-family="${FONT}" font-size="40" fill="#ffffff" text-anchor="middle">No account &#183; No server &#183; Works offline</text>`);
await out("square-1080.png", 1080, 1080, grad("g", "#818cf8", "#22d3ee"),
  `<rect width="1080" height="1080" fill="#0B1220"/>` +
  mark(140, 260, 2.5, ...DARK) + wordmark(380, 385, 110, "#f1f5f9", "#818cf8") +
  `<text x="540" y="640" font-family="${FONT}" font-size="46" fill="#94a3b8" text-anchor="middle">Voice notes &#8594; text + TL;DR</text>` +
  `<text x="540" y="800" font-family="${FONT}" font-size="38" fill="#e2e8f0" text-anchor="middle">No account &#183; No server &#183; Works offline</text>`);

console.log("Logo kit scritto in public/kit/");
