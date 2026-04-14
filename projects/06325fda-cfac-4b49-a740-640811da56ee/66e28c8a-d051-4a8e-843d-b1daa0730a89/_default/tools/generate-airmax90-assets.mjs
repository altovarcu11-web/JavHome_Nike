import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = "assets/visual-design/nike-airmax90";
mkdirSync(outDir, { recursive: true });

const palette = {
  ink: "#111111",
  paper: "#f6f2ea",
  white: "#ffffff",
  infrared: "#ff3b30",
  volt: "#c8ff2e",
  teal: "#00a7a5",
  concrete: "#6f7377",
  charcoal: "#242424",
};

const assets = [
  ["hero-banner-icon-status.svg", 1920, 1080, "Icon Status", "Everyday Air", "Wide left copy slot; product motion right"],
  ["hero-banner-visible-comfort.svg", 1920, 1080, "Visible Comfort", "City Ready", "Centered product with lower CTA lane"],
  ["landing-hero-background.svg", 1920, 1080, "Street Motion", "EN / ES safe zone", "Background-only hero with left copy slot"],
  ["product-showcase-profile.svg", 1400, 1000, "Profile Focus", "$120", "PDP/product card showcase"],
  ["product-showcase-detail.svg", 1400, 1000, "Max Air Detail", "Visible cushion", "Detail crop and comfort module"],
  ["product-showcase-fit-grid.svg", 1400, 1000, "Fit Rotation", "Denim / cargos / activewear", "Three-card styling module"],
  ["feature-icon-air.svg", 512, 512, "AIR", "", "Feature icon: visible cushioning"],
  ["feature-icon-style.svg", 512, 512, "90", "", "Feature icon: heritage style"],
  ["feature-icon-versatility.svg", 512, 512, "FIT", "", "Feature icon: outfit versatility"],
  ["feature-icon-value.svg", 512, 512, "$120", "", "Feature icon: smart value"],
  ["instagram-square-01-icon.svg", 1080, 1080, "Shop the Icon", "Nike Air Max 90", "Meta square prospecting"],
  ["instagram-square-02-comfort.svg", 1080, 1080, "Step Into Air", "All-day city cushioning", "Meta square comfort angle"],
  ["instagram-square-03-fits.svg", 1080, 1080, "One Pair. More Fits.", "Denim / cargos / activewear", "Meta square versatility angle"],
  ["instagram-square-04-value.svg", 1080, 1080, "$120 Daily Icon", "Heritage you can wear now", "Meta square value angle"],
  ["instagram-story-01-icon.svg", 1080, 1920, "Shop the Icon", "Swipe / Tap CTA", "Story safe zones preserved"],
  ["instagram-story-02-comfort.svg", 1080, 1920, "Visible Air", "Built for long days", "Story comfort angle"],
  ["instagram-story-03-transition.svg", 1080, 1920, "From Campus to Night", "One sneaker rotation", "Story transition angle"],
  ["instagram-story-04-spanish.svg", 1080, 1920, "Estilo que se mueve", "Air Max 90", "Spanish story variant"],
  ["tiktok-cover-01-fit-check.svg", 1080, 1920, "Fit Check", "Air Max 90", "TikTok cover top-safe title"],
  ["tiktok-cover-02-day-night.svg", 1080, 1920, "Day to Night", "City movement", "TikTok transition cover"],
  ["tiktok-cover-03-comfort.svg", 1080, 1920, "Visible Air", "Move all day", "TikTok comfort cover"],
  ["facebook-ad-01-icon.svg", 1200, 628, "Nike Air Max 90", "Shop the everyday icon", "Facebook feed ad"],
  ["facebook-ad-02-value.svg", 1200, 628, "$120 Nike Heritage", "Daily comfort. Street style.", "Facebook value ad"],
  ["facebook-ad-03-spanish.svg", 1200, 628, "Air Max 90", "Comodidad visible para tu ciudad", "Facebook Spanish ad"],
];

function esc(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function textBlock(x, y, title, subtitle, scale = 1, light = false) {
  const fill = light ? palette.white : palette.ink;
  const subFill = light ? palette.paper : palette.charcoal;
  return `
    <text x="${x}" y="${y}" font-family="Arial Black, Impact, sans-serif" font-size="${Math.round(74 * scale)}" font-weight="900" letter-spacing="0" fill="${fill}">${esc(title)}</text>
    ${subtitle ? `<text x="${x}" y="${y + 58 * scale}" font-family="Arial, sans-serif" font-size="${Math.round(28 * scale)}" font-weight="700" letter-spacing="0" fill="${subFill}">${esc(subtitle)}</text>` : ""}
  `;
}

function shoe(cx, cy, s, flip = false) {
  const m = flip ? `translate(${cx} ${cy}) scale(${-s} ${s}) translate(${-cx} ${-cy})` : "";
  return `
  <g transform="${m}">
    <path d="M ${cx - 330 * s} ${cy + 90 * s} C ${cx - 225 * s} ${cy + 30 * s}, ${cx - 165 * s} ${cy - 78 * s}, ${cx - 55 * s} ${cy - 72 * s} C ${cx + 80 * s} ${cy - 65 * s}, ${cx + 162 * s} ${cy + 2 * s}, ${cx + 302 * s} ${cy + 36 * s} C ${cx + 390 * s} ${cy + 58 * s}, ${cx + 420 * s} ${cy + 92 * s}, ${cx + 390 * s} ${cy + 132 * s} L ${cx - 318 * s} ${cy + 132 * s} C ${cx - 360 * s} ${cy + 130 * s}, ${cx - 368 * s} ${cy + 112 * s}, ${cx - 330 * s} ${cy + 90 * s} Z" fill="${palette.white}" stroke="${palette.ink}" stroke-width="${10 * s}" />
    <path d="M ${cx - 205 * s} ${cy + 60 * s} C ${cx - 135 * s} ${cy - 28 * s}, ${cx - 32 * s} ${cy - 40 * s}, ${cx + 95 * s} ${cy + 45 * s}" fill="none" stroke="${palette.infrared}" stroke-width="${22 * s}" stroke-linecap="round" />
    <rect x="${cx + 122 * s}" y="${cy + 78 * s}" width="${146 * s}" height="${38 * s}" rx="${19 * s}" fill="${palette.paper}" stroke="${palette.ink}" stroke-width="${6 * s}" />
    <circle cx="${cx + 168 * s}" cy="${cy + 96 * s}" r="${17 * s}" fill="${palette.teal}" />
    <path d="M ${cx - 260 * s} ${cy + 136 * s} L ${cx + 368 * s} ${cy + 136 * s}" stroke="${palette.ink}" stroke-width="${24 * s}" stroke-linecap="round" />
    <path d="M ${cx - 95 * s} ${cy - 22 * s} L ${cx + 18 * s} ${cy + 32 * s}" stroke="${palette.ink}" stroke-width="${8 * s}" stroke-linecap="round" />
    <path d="M ${cx - 48 * s} ${cy - 30 * s} L ${cx + 62 * s} ${cy + 22 * s}" stroke="${palette.ink}" stroke-width="${8 * s}" stroke-linecap="round" />
    <path d="M ${cx - 148 * s} ${cy + 42 * s} L ${cx - 36 * s} ${cy + 92 * s}" stroke="${palette.concrete}" stroke-width="${8 * s}" stroke-linecap="round" />
  </g>`;
}

function background(w, h, variant) {
  const grid = Array.from({ length: 9 }, (_, i) => {
    const x = ((i * 241) % w) - 80;
    const y = ((i * 173) % h) - 70;
    const c = i % 3 === 0 ? palette.infrared : i % 3 === 1 ? palette.teal : palette.volt;
    return `<rect x="${x}" y="${y}" width="${Math.max(80, w * 0.18)}" height="${Math.max(28, h * 0.035)}" transform="rotate(-12 ${x} ${y})" fill="${c}" opacity="${i % 2 ? 0.7 : 0.95}" />`;
  }).join("");
  return `
    <rect width="${w}" height="${h}" fill="${variant % 2 ? palette.ink : palette.paper}" />
    <path d="M ${w * 0.05} ${h * 0.8} C ${w * 0.28} ${h * 0.54}, ${w * 0.52} ${h * 0.95}, ${w * 0.95} ${h * 0.34}" fill="none" stroke="${variant % 2 ? palette.white : palette.ink}" stroke-width="${Math.max(8, w * 0.012)}" opacity="0.18" />
    ${grid}
    <rect x="${w * 0.06}" y="${h * 0.08}" width="${w * 0.36}" height="${h * 0.78}" fill="${variant % 2 ? palette.ink : palette.paper}" opacity="0.72" />
  `;
}

function icon(title, index) {
  const color = [palette.infrared, palette.teal, palette.volt, palette.ink][index % 4];
  return `
    <rect width="512" height="512" fill="${palette.paper}" />
    <circle cx="256" cy="256" r="178" fill="${color}" opacity="0.92" />
    <path d="M126 286 C178 204, 278 186, 386 252" fill="none" stroke="${palette.ink}" stroke-width="26" stroke-linecap="round" />
    <text x="256" y="286" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-size="${title.length > 3 ? 82 : 118}" font-weight="900" letter-spacing="0" fill="${palette.white}">${esc(title)}</text>
  `;
}

function render(name, w, h, title, subtitle, note, index) {
  const isIcon = name.startsWith("feature-icon");
  const vertical = h > w;
  const wide = w / h > 1.5;
  const light = index % 2 === 1;
  const body = isIcon
    ? icon(title, index)
    : `
      ${background(w, h, index)}
      ${shoe(w * (wide ? 0.69 : 0.5), h * (vertical ? 0.58 : 0.56), Math.min(w, h) / 1050, index % 3 === 0)}
      ${textBlock(w * (wide ? 0.08 : 0.09), h * (vertical ? 0.16 : 0.18), title, subtitle, Math.min(w, h) / 900, light)}
      <rect x="${w * 0.08}" y="${h * 0.82}" width="${w * (wide ? 0.28 : 0.48)}" height="${Math.max(52, h * 0.07)}" rx="8" fill="${light ? palette.white : palette.ink}" opacity="0.94" />
      <text x="${w * 0.1}" y="${h * 0.865}" font-family="Arial, sans-serif" font-size="${Math.max(24, Math.round(Math.min(w, h) / 34))}" font-weight="800" letter-spacing="0" fill="${light ? palette.ink : palette.white}">CTA / COPY SLOT</text>
      <text x="${w * 0.08}" y="${h * 0.95}" font-family="Arial, sans-serif" font-size="${Math.max(18, Math.round(Math.min(w, h) / 50))}" font-weight="700" letter-spacing="0" fill="${light ? palette.white : palette.ink}" opacity="0.74">${esc(note)}</text>
    `;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <desc>${esc(note)}</desc>
  ${body}
</svg>
`;
}

const rows = [];
assets.forEach(([name, w, h, title, subtitle, note], index) => {
  writeFileSync(join(outDir, name), render(name, w, h, title, subtitle, note, index));
  rows.push(`| ${name} | ${w}x${h} | ${note} | ${subtitle || "No required text"} |`);
});

writeFileSync("docs/nike-airmax90-visual-package.md", `# Nike Air Max 90 Visual Direction and Launch Assets

## Creative Direction Summary

- Visual mood: streetwear, motion-led, high-contrast urban energy with clean product focus and practical daily-wear confidence.
- Composition rules: keep the shoe or product module dominant, reserve a clear copy/CTA lane, preserve mobile-safe margins, and avoid crowded lifestyle scenes that compete with bilingual text.
- Color and contrast: concrete neutrals, black, white, infrared red, teal, and volt accents. Use red for momentum and CTA emphasis, teal/volt as secondary motion cues, and neutral blocks for EN/ES text readability.
- Typography: heavy condensed headline style, plain sans-serif support copy, no tight tracking, short headline lines that can expand by 25-35% for Spanish.
- Bilingual overlay considerations: design each placement with a text-safe lane, avoid baking long claims into imagery, and keep CTA areas wide enough for "Shop Now", "Comprar ahora", "Step Into Air", and "Siente el Air".

## Required Asset Inventory

| File | Dimensions | Placement / Use | Recommended copy slot |
| --- | ---: | --- | --- |
${rows.join("\n")}

## Copy Overlay Slots

- Hero A: "Shop the Icon" / "Compra el icono" plus CTA.
- Hero B: "Step Into Air" / "Siente el Air" plus comfort support line.
- Social icon angle: short headline at top-left or top-safe zone, CTA in lower slot.
- Social comfort angle: product centered with visible-cushion callout and short support copy.
- TikTok covers: keep titles within the top 35% and avoid lower UI obstruction.
- Facebook ads: headline left, product right, CTA bar lower-left.

## Production Notes

- SVG files are source assets at the requested dimensions and can be exported to PNG/JPG by the web or ads production owner.
- Product illustration is stylized and avoids celebrity, athlete, retailer, and unsupported colorway implications.
- Final paid-media exports should be checked against Meta/TikTok text visibility, safe-zone, and landing page tracking requirements before launch.
`);

console.log(`Generated ${assets.length} SVG assets in ${outDir}`);
console.log("Generated docs/nike-airmax90-visual-package.md");
