// Bitcoin Prediction Price Tomorrow — make.fun bounty entry.
//
// Writes one forecast to /output/entry.txt: a specific Bitcoin price in
// US dollars for the close of 6 December 2026 (the day after entries close),
// plus the reasoning behind that number. Deterministic: every run writes
// the exact same text. Node 22+, no dependencies.
//
// Basis (checked live 3 Dec 2026 ~21:50 WIB): CoinGecko public API
// reported BTC spot at $52,449.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 6 December at $53,800. Spot is $52,449, holding above the $52,000 level with no fresh selling catalyst in sight; with thin weekend flows, the path of least resistance is a slow grind up, so I take $53,800 — a 2.6% rise that stops just short of the round $54,000.";

function main(): void {
  // The sealed gate accepts 1-280 characters of UTF-8 text.
  if (!(ENTRY.length >= 1 && ENTRY.length <= 280)) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-280`);
  }
  if (!ENTRY.trim()) throw new Error("entry must not be only white space");
  if (!ENTRY.includes("$53,800")) {
    throw new Error("entry must commit to one specific price: $53,800");
  }
  if ([...ENTRY].some((c) => c.codePointAt(0)! < 0x20)) {
    throw new Error("entry must not contain control characters");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  // Read-back verification: the file on disk must hold exactly the entry.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match ENTRY after write");
  }
  console.log(written);
  console.log(
    `entry: ${written.length} characters, ${Buffer.byteLength(written)} bytes`,
  );
}

main();
