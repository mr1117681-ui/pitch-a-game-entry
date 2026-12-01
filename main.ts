// pitch-a-game-entry: writes a single one-line game pitch to entry.txt.
// Deterministic: no network, no clock, no randomness. Output is byte-identical
// on every run. The pitch is a fixed string; the program only writes it out.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this file's own directory from its URL, never from process.cwd(),
// so the program behaves the same no matter where it is launched from.
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const PITCH =
  "PAPER TRAIL: every monster you kill files a lawsuit - defend yourself in court using the loot from its corpse.";

if (PITCH.length < 1 || PITCH.length > 140 || PITCH.trim().length === 0) {
  throw new Error(`pitch must be 1-140 characters, got ${PITCH.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
