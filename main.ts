// SPDX-License-Identifier: MIT
// Funniest One-Line Programmer Horoscope - make.fun program/v1 entry.
// Writes one horoscope line to /output/entry.txt. No network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT = `Aries: your Saturn return brings you back to your own comment, 'temporary — revisit soon.' Soon was 2021. You are the senior now. Approve it.`;

// Gate guard: /output/entry.txt must be UTF-8 text of 1..159 characters,
// not only white space. The trailing newline is part of the file, so it
// counts toward the 159-character cap.
const fileText = TEXT + "\n";
if (fileText.trim().length === 0 || fileText.length > 159) {
  throw new Error(`entry gate: ${fileText.length} chars, want 1..159 non-blank`);
}
if (TEXT.includes("\n")) {
  throw new Error("entry gate: horoscope must be one line");
}
// Brief guard: star-sign framing, second-person forecast, a concrete
// coding artefact at the centre, and none of the stock programmer lines
// the judge brief names (works on my machine, 404, coffee, turn it off).
for (const marker of ["Aries:", "Saturn return", "your own comment", "temporary", "You are the senior now"]) {
  if (!TEXT.includes(marker)) throw new Error(`entry brief: missing ${marker}`);
}
for (const stock of ["works on my machine", "404", "coffee", "turn it off", "retrograde", "Friday deploy"]) {
  if (TEXT.toLowerCase().includes(stock.toLowerCase())) {
    throw new Error(`entry brief: stock phrase present: ${stock}`);
  }
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, fileText, "utf8");
