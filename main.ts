import * as fs from "node:fs";

// One line: what a GPS says out loud the moment it finally gives up on
// you. The joke is the device quitting like a fed-up employee: it has
// counted your missed turns, it is going home, and it leaves you with a
// flat "good luck finding yours" — the GPS has a home, and you, apparently,
// do not know where yours is. Flat, faintly passive-aggressive device
// voice; a confession and a small betrayal in one breath; no stock
// "recalculating" or signal-loss wording anywhere.
const text =
  "You missed fourteen turns. I'm going home. Good luck finding yours.";

// Gate: one line, 1-200 characters, UTF-8, not only whitespace.
// The line is 67 characters, all ASCII, so it is 67 bytes with no
// trailing newline. ASCII-only is deliberate: byte count equals char
// count, and a smaller text wins an exact tie on the leaderboard.
// No newline at the end: the gate counts the file's bytes as the entry.
if (text.length !== 67) {
  throw new Error(`Expected the 67-character line, got ${text.length}`);
}
if (text.length < 1 || text.length > 200) {
  throw new Error(`Expected 1-200 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
