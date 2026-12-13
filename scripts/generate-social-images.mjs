import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const output = path.resolve("public");
const cards = [
  {
    file: "portfolio.png",
    eyebrow: "SOFTWARE DEVELOPER",
    title: ["Ideas into", "working software."],
    subtitle: "Python applications  /  Rust systems programming",
  },
  {
    file: "shinu-os.png",
    eyebrow: "CASE STUDY  /  SYSTEMS PROGRAMMING",
    title: ["Shinu OS"],
    subtitle: "Experimental x86-64 operating system  /  Rust",
  },
  {
    file: "whoami.png",
    eyebrow: "CASE STUDY  /  BACKEND ENGINEERING",
    title: ["Who am I?"],
    subtitle: "Multiplayer Telegram game bot  /  Python",
  },
];

function socialCard(card) {
  const titleMarkup = card.title
    .map(
      (line, index) =>
        '<text x="66" y="' + (250 + index * 76) + '" class="title">' + line + "</text>",
    )
    .join("");
  const subtitleY = card.title.length > 1 ? 430 : 355;

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">',
    "<defs>",
    '<linearGradient id="background" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0b0f17"/><stop offset="1" stop-color="#18243a"/></linearGradient>',
    '<radialGradient id="glow"><stop stop-color="#405b98" stop-opacity=".48"/><stop offset="1" stop-color="#405b98" stop-opacity="0"/></radialGradient>',
    '<linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d0dcff" stop-opacity=".9"/><stop offset="1" stop-color="#8199d6" stop-opacity=".1"/></linearGradient>',
    '<pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#8297c0" stroke-opacity=".12"/></pattern>',
    "<style>",
    ".title{fill:#eef2fa;font-family:Inter,Arial,sans-serif;font-size:68px;font-weight:700;letter-spacing:-4px}",
    ".eyebrow{fill:#b9c9ff;font-family:monospace;font-size:16px;letter-spacing:2px}",
    ".subtitle{fill:#b4bece;font-family:Inter,Arial,sans-serif;font-size:22px}",
    ".footer{fill:#9ab0ff;font-family:monospace;font-size:15px;letter-spacing:2px}",
    "</style>",
    "</defs>",
    '<rect width="1200" height="630" fill="url(#background)"/>',
    '<rect width="1200" height="630" fill="url(#grid)"/>',
    '<ellipse cx="920" cy="292" rx="360" ry="330" fill="url(#glow)"/>',
    '<g fill="none" stroke="url(#orbit)"><ellipse cx="920" cy="290" rx="248" ry="110" stroke-width="2" transform="rotate(-24 920 290)"/><ellipse cx="920" cy="290" rx="194" ry="82" stroke-width="1.5" transform="rotate(32 920 290)"/><ellipse cx="920" cy="290" rx="140" ry="58" stroke-width="1.5" transform="rotate(-10 920 290)" stroke-dasharray="4 9"/></g>',
    '<circle cx="920" cy="290" r="52" fill="#9ab0ff" fill-opacity=".12" stroke="#b9c9ff" stroke-width="2"/>',
    '<circle cx="920" cy="290" r="28" fill="#b9c9ff"/>',
    '<g fill="#b9c9ff"><circle cx="685" cy="185" r="5"/><circle cx="1120" cy="180" r="5"/><circle cx="1065" cy="432" r="5"/><circle cx="755" cy="470" r="5"/></g>',
    '<rect x="64" y="62" width="390" height="48" rx="24" fill="#141c2a" stroke="#425675"/>',
    '<circle cx="88" cy="86" r="5" fill="#9ab0ff"/>',
    '<text x="108" y="92" class="eyebrow">' + card.eyebrow + "</text>",
    titleMarkup,
    '<text x="66" y="' + subtitleY + '" class="subtitle">' + card.subtitle + "</text>",
    '<path d="M64 530H1136" stroke="#35445e"/>',
    '<text x="66" y="570" class="footer">KEPP  /  NEFEI1</text>',
    '<text x="900" y="570" class="eyebrow">NEFEI1.GITHUB.IO</text>',
    "</svg>",
  ].join("");
}

await mkdir(path.join(output, "og"), { recursive: true });

for (const card of cards) {
  await sharp(Buffer.from(socialCard(card)))
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(path.join(output, "og", card.file));
}

const touchIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect width="180" height="180" rx="42" fill="#141c2a"/><path d="M45 37h24v48l39-48h31L99 89l43 54h-31L69 98v45H45z" fill="#eef2fa"/><circle cx="145" cy="145" r="10" fill="#9ab0ff"/></svg>';

await sharp(Buffer.from(touchIcon))
  .png({ compressionLevel: 9 })
  .toFile(path.join(output, "apple-touch-icon.png"));
