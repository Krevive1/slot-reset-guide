import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const BANNED_PHRASES = [
  "必勝",
  "絶対勝てる",
  "絶対に勝てる",
  "三店方式",
  "換金率",
  "違法カジノ",
  "裏カジノ",
];

const CONTENT_DIR = path.join(process.cwd(), "content", "machines");
const files = readdirSync(CONTENT_DIR).filter((file) => file.endsWith(".json"));

let hasViolation = false;

for (const file of files) {
  const raw = readFileSync(path.join(CONTENT_DIR, file), "utf-8");
  const hero = JSON.parse(raw).heroImage;
  if (typeof hero !== "string" || !hero) {
    console.error(`[compliance] "${file}" has no heroImage (machine thumbnail is required before launch)`);
    hasViolation = true;
  } else if (!existsSync(path.join(process.cwd(), "public", hero))) {
    console.error(`[compliance] "${file}" heroImage file not found: public${hero}`);
    hasViolation = true;
  }
  for (const phrase of BANNED_PHRASES) {
    if (raw.includes(phrase)) {
      console.error(`[compliance] "${file}" contains banned phrase: "${phrase}"`);
      hasViolation = true;
    }
  }
}

if (hasViolation) {
  console.error("\nCompliance check failed. Remove the flagged phrases before building.");
  process.exit(1);
}

console.log(`[compliance] OK - ${files.length} machine file(s) checked, no banned phrases found, all heroImage files present.`);
