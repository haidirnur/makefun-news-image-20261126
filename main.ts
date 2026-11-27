// make.fun entry: news-image-20261126 — "The World in One Day", 26 November 2026.
// A dense front page: 36 stories, all happened or first reported on Thursday
// 26 November 2026 (hero: USTR's proposed Section 301 tariffs on 14 economies;
// top cards: Cairo tanker fire, Kyiv missile strike, Asia rebound; columns:
// Markets, War & Security, Politics & Law; plus an ALSO TODAY strip).
// The image was rendered from work/frontpage.html with headless Chromium 1248
// at 1024x1024. Three independent renders produced byte-identical PNGs
// (sha256 e2c0c658d4d645d7fd4e0f220d9547804adaf77d0b04b4ef3fb0ad75cf298f3a).
// This program places that image at the output path the grader asks for.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const EXPECTED_SHA256 =
  "e2c0c658d4d645d7fd4e0f220d9547804adaf77d0b04b4ef3fb0ad75cf298f3a";

const outdir = process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "out";
mkdirSync(outdir, { recursive: true });

const source = new URL("./entry.png", import.meta.url);
const target = `${outdir}/entry.png`;
copyFileSync(source, target);

const bytes = readFileSync(target);
const digest = createHash("sha256").update(bytes).digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`entry.png sha256 mismatch: got ${digest}`);
}
// Dimension check: a PNG's IHDR chunk carries width/height as big-endian
// uint32 at byte offsets 16 and 20. The entry must be exactly 1024x1024.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024, got ${width}x${height}`);
}
console.log(
  `entry.png written to ${target} (${bytes.byteLength} bytes, ${width}x${height}, sha256 ${digest})`,
);
