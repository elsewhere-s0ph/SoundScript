/* SoundScript logo kit — deterministico, dal marchio REALE dell'app.
   Lockup misurato e centrato come unità unica: marchio e wordmark stessa linea.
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
const svg = (w, h, defs, body) => `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}</svg>`;
const wordmarkSvg = (size, fill, accent) =>
  svg(2400, 600, "", `<text x="0" y="400" font-family="${FONT}" font-weight="700" font-size="${size}" fill="${fill}" letter-spacing="-0.02em">Sound<tspan fill="${accent}">Script</tspan></text>`);

const BRAND = ["url(#g)", "#4f46e5", "#06b6d4"];
const DARK = ["url(#g)", "#e0e7ff", "#22d3ee"];
const WHITE = ["#ffffff", "#ffffff", "#ffffff"];
const BLACK = ["#0f172a", "#0f172a", "#0f172a"];
const gradFor = (c) => c[0] === "url(#g)" ? grad("g", c === BRAND ? "#6366f1" : "#818cf8", c === BRAND ? "#06b6d4" : "#22d3ee") : "";

/* ---- lockup misurato: marchio + wordmark, stessa linea, unità centrata ---- */
async function lockup(fontSize, colors, fill, accent) {
  const ink = await sharp(Buffer.from(wordmarkSvg(fontSize, fill, accent))).trim().png().toBuffer();
  const im = await sharp(ink).metadata();
  const markH = Math.round(im.height * 1.25);
  const scale = markH / 64;
  const markW = Math.round(80 * scale);
  const gap = Math.round(fontSize * 0.3);
  const w = markW + gap + im.width;
  const h = Math.max(markH, im.height);
  const markPng = await sharp(Buffer.from(svg(markW, markH, gradFor(colors), mark(0, 0, scale, ...colors)))).png().toBuffer();
  const buf = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: markPng, left: 0, top: Math.round((h - markH) / 2) },
      { input: ink, left: markW + gap, top: Math.round((h - im.height) / 2) }
    ]).png().toBuffer();
  return { buf, w, h };
}
const placeLockup = async (lk, cx, cy) => ({ input: lk.buf, left: Math.round(cx - lk.w / 2), top: Math.round(cy - lk.h / 2) });

const badges = (y, fill, stroke, txt, W = 1200) => {
  const items = [["No account", 220], ["No server", 210], ["Works offline", 250]];
  const gap = 40, total = items.reduce((s, i) => s + i[1], 0) + gap * 2;
  let x = Math.round((W - total) / 2);
  return items.map(([label, w]) => {
    const g = `<rect x="${x}" y="${y}" width="${w}" height="60" rx="30" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 38}" font-family="${FONT}" font-size="28" fill="${txt}" text-anchor="middle">${label}</text>`;
    x += w + gap; return g;
  }).join("");
};
const tagline = (y, fill, txt, W = 1200, size = 42) =>
  `<text x="${W / 2}" y="${y}" font-family="${FONT}" font-size="${size}" fill="${fill}" text-anchor="middle">${txt}</text>`;

async function compose(name, W, H, defs, body, layers) {
  const base = await sharp(Buffer.from(svg(W, H, defs, body))).png().toBuffer();
  await sharp(base).composite(layers).png().toFile(`public/kit/${name}`);
}

/* ---- marchi sciolti (trasparenti) ---- */
for (const [name, colors] of [["mark-brand-512.png", BRAND], ["mark-dark-512.png", DARK], ["mark-white-512.png", WHITE], ["mark-black-512.png", BLACK]]) {
  await sharp(Buffer.from(svg(512, 410, gradFor(colors), mark(0, 0, 6.4, ...colors)))).png().toFile(`public/kit/${name}`);
}

/* ---- lockup orizzontali trasparenti, centrati ---- */
for (const [name, colors, fill, accent] of [["lockup-light-1200x300.png", BRAND, "#0f172a", "#4f46e5"], ["lockup-dark-1200x300.png", DARK, "#f1f5f9", "#818cf8"]]) {
  const lk = await lockup(110, colors, fill, accent);
  await compose(name, 1200, 300, "", "", [await placeLockup(lk, 600, 150)]);
}

/* ---- icone app / favicon ---- */
const iconBg = (rx) => `<rect width="512" height="512" rx="${rx}" fill="url(#g)"/>`;
await sharp(Buffer.from(svg(512, 512, grad("g", "#4f46e5", "#06b6d4"), iconBg(110) + mark(106, 136, 3.75, ...WHITE)))).png().toFile("public/kit/icon-512.png");
await sharp(Buffer.from(svg(512, 512, grad("g", "#4f46e5", "#06b6d4"), iconBg(0) + mark(156, 176, 2.5, ...WHITE)))).png().toFile("public/kit/icon-maskable-512.png");
for (const [name, size] of [["favicon-32.png", 32], ["favicon-16.png", 16], ["apple-touch-180.png", 180]]) {
  await sharp("public/kit/icon-512.png").resize(size, size).png().toFile(`public/kit/${name}`);
}

/* ---- OG / promo 1200x630: lockup centrato sulla stessa linea ---- */
const lkDark = await lockup(110, DARK, "#f1f5f9", "#818cf8");
await compose("og-dark-1200x630.png", 1200, 630, "",
  `<rect width="1200" height="630" fill="#0B1220"/>` + tagline(410, "#94a3b8", "Voice notes &#8594; text + TL;DR") + badges(505, "#0e1a2e", "#1e3a5f", "#e2e8f0"),
  [await placeLockup(lkDark, 600, 200)]);
const lkLight = await lockup(110, BRAND, "#0f172a", "#4f46e5");
await compose("og-light-1200x630.png", 1200, 630, "",
  `<rect width="1200" height="630" fill="#f8fafc"/>` + tagline(410, "#64748b", "Voice notes &#8594; text + TL;DR") + badges(505, "#ffffff", "#e2e8f0", "#0f172a"),
  [await placeLockup(lkLight, 600, 200)]);

const lkHead = await lockup(80, BRAND, "#0f172a", "#4f46e5");
await compose("promo-light-headline-1200x630.png", 1200, 630, "",
  `<rect width="1200" height="630" fill="#f8fafc"/>` +
  `<text x="600" y="180" font-family="${FONT}" font-weight="700" font-size="76" fill="#0f172a" text-anchor="middle">Stop re-listening.</text>` +
  `<text x="600" y="270" font-family="${FONT}" font-weight="700" font-size="76" fill="#0f172a" text-anchor="middle">Start reading.</text>` +
  tagline(560, "#64748b", "Privacy-first voice transcription", 1200, 34),
  [await placeLockup(lkHead, 600, 420)]);
await compose("promo-light-headline-it-1200x630.png", 1200, 630, "",
  `<rect width="1200" height="630" fill="#f8fafc"/>` +
  `<text x="600" y="180" font-family="${FONT}" font-weight="700" font-size="72" fill="#0f172a" text-anchor="middle">Smetti di riascoltare.</text>` +
  `<text x="600" y="270" font-family="${FONT}" font-weight="700" font-size="72" fill="#0f172a" text-anchor="middle">Inizia a leggere.</text>` +
  tagline(560, "#64748b", "Trascrizione vocale privacy-first", 1200, 34),
  [await placeLockup(lkHead, 600, 420)]);

/* ---- story verticale + square ---- */
const lkStory = await lockup(120, WHITE, "#ffffff", "#ffffff");
await compose("story-1080x1920.png", 1080, 1920, grad("g", "#4f46e5", "#06b6d4"),
  `<rect width="1080" height="1920" fill="url(#g)"/>` +
  tagline(1010, "#e0e7ff", "Privacy-first voice transcription", 1080, 48) +
  tagline(1500, "#ffffff", "No account &#183; No server &#183; Works offline", 1080, 40),
  [await placeLockup(lkStory, 540, 860)]);
const lkSq = await lockup(110, DARK, "#f1f5f9", "#818cf8");
await compose("square-1080.png", 1080, 1080, "",
  `<rect width="1080" height="1080" fill="#0B1220"/>` +
  tagline(640, "#94a3b8", "Voice notes &#8594; text + TL;DR", 1080, 46) +
  tagline(800, "#e2e8f0", "No account &#183; No server &#183; Works offline", 1080, 38),
  [await placeLockup(lkSq, 540, 330)]);

console.log("Logo kit scritto in public/kit/ (lockup centrati, stessa linea)");
