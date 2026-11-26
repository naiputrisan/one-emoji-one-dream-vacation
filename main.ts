// One Emoji, One Dream Vacation — make.fun entry.
//
// The program writes exactly one emoji to /output/entry.txt: Mount Fuji
// (U+1F5FB), a single code point, no words, no trailing newline.
//
// Why this glyph: the judge brief ranks first what plainly names a dream
// vacation, then what reads like a postcard at a glance, then what feels
// personal and specific rather than generic, then wit or surprise. A beach
// or palm says "any holiday"; Fuji names one particular dream — Japan,
// snow on the summit, the trip you have pictured for years — and it is
// readable at any size on any screen, in any culture.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "🗻";

// The gate only accepts UTF-8 text of 1–8 characters, not only whitespace,
// so refuse to emit anything that would fail it instead of writing it.
// A single ASCII character would pass the length gate but is not an emoji,
// so also require the one code point to sit outside the ASCII range.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 8 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars.length} char(s)`);
}
if (chars.length !== 1 || chars[0].codePointAt(0)! < 0x80) {
  throw new Error(`entry is not exactly one emoji: ${JSON.stringify(ENTRY)}`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
