import sharp from "sharp";
import fs from "node:fs/promises";
for (const name of ["vladivostok", "coast", "city"]) {
  for (const ext of ["webp", "avif"])
    await sharp(`public/images/${name}.jpg`)
      .resize(2200, 1400, { fit: "inside", withoutEnlargement: true })
      [ext]({ quality: ext === "webp" ? 85 : 60 })
      .toFile(`public/images/${name}.${ext}`);
}
const mark = (color) =>
  `<g fill="none" stroke="${color}" stroke-width="1.7"><circle cx="50" cy="50" r="39"/><path d="M50 0v17M50 83v17M0 50h17M83 50h17"/><path d="m21 56 18-25 16 21 9-12 16 20M21 65c15-15 35 15 58-3M29 73c13-7 26 6 42-1" stroke-width="2.5"/></g>`;
for (const variant of ["dark", "light", "mono"]) {
  const ink = variant === "light" ? "#0A1D27" : "#F4F0E7";
  const accent = variant === "mono" ? ink : "#FE754C";
  const bg = variant === "light" ? "#F4F0E7" : "#0A1D27";
  for (const layout of ["horizontal", "primary", "mark", "avatar"]) {
    const symbol = layout === "mark" || layout === "avatar";
    const stacked = layout === "primary";
    const width = symbol ? 512 : stacked ? 700 : 1000,
      height = symbol ? 512 : stacked ? 480 : 220;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="${bg}"/>${symbol ? `<g transform="translate(90 90) scale(3.32)">${mark(accent)}</g>` : stacked ? `<g transform="translate(275 45) scale(1.5)">${mark(accent)}</g><text x="350" y="300" text-anchor="middle" font-family="Arial,sans-serif" font-size="64" font-weight="bold" letter-spacing="1" fill="${ink}">VOSTOK <tspan fill="${accent}">WAVE</tspan></text><text x="350" y="345" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" letter-spacing="7" fill="${ink}">BEYOND THE ORDINARY</text>` : `<g transform="translate(45 40) scale(1.4)">${mark(accent)}</g><text x="225" y="115" font-family="Arial,sans-serif" font-size="67" font-weight="bold" letter-spacing="1" fill="${ink}">VOSTOK <tspan fill="${accent}">WAVE</tspan></text><text x="228" y="151" font-family="Arial,sans-serif" font-size="16" letter-spacing="7" fill="${ink}">BEYOND THE ORDINARY</text>`}</svg>`;
    await fs.writeFile(`public/brand/${layout}-${variant}.svg`, svg);
    await sharp(Buffer.from(svg))
      .png()
      .toFile(`public/brand/${layout}-${variant}.png`);
  }
}
await fs.writeFile(
  "public/brand/favicon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="8" fill="#0A1D27"/>${mark("#FE754C")}</svg>`,
);
