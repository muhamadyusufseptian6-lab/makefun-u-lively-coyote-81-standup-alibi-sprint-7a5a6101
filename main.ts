// Standup Alibi Sprint — make.fun entry
// Writes one line (168 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I overslept because my neighbour's rooster — in a fifth-floor flat, in the city — started crowing at 3 a.m., so I spent standup filing a noise complaint against a bird.";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
