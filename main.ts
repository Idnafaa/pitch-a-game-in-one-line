// Pitch a Game in One Line
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — a one-line pitch for an original game — to
// /output/entry.txt, where the contest's sealed gate checks it is UTF-8
// text of 1 to 140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = outDir.endsWith("/") ? outDir + "entry.txt" : outDir + "/entry.txt";

// The winning pitch, picked from the ten candidates scored in
// CANDIDATES.md against the published judge brief: the title and hook land
// in the first three words, the twist is a role reversal (you are the
// dungeon's night crew, not its raider), and the line conjures an exact
// moment of play — rebuilding traps against a dawn deadline as the next
// hero party reaches the door.
const LINE =
  "Graveyard Shift: you're the skeleton crew rebuilding a looted dungeon's " +
  "traps each night, racing dawn and the next hero party at the door.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
}

main();
