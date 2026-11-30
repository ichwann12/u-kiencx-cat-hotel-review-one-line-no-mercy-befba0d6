// Cat Hotel Review: One Line, No Mercy
// Writes one original one-line hotel review, in a cat's voice, to entry.txt.
// The line is a fixed string authored for this entry: three hotel services
// (spa, minibar, bellhop) rated the way a guest would rate a stay, with the
// punch carried in the final clause.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One clause per hotel service the cat is rating, in the order a guest
// would list them (spa, minibar, bellhop), plus the verdict. Keeping the
// clauses separate makes each joke editable on its own without touching
// the rest of the line.
const SERVICES = [
  "The spa is a warm laptop",
  "the minibar is a dripping tap",
  "and the bellhop sleeps in my bed",
] as const;
const VERDICT = "one star, would shed again.";

const LINE = `${SERVICES.join(", ")} \u2014 ${VERDICT}`;

// Guard the entry: the line is exactly 119 characters. If an edit ever
// changes its length, fail loudly here instead of submitting a different
// review than the one that was judged.
if ([...LINE].length !== 119) {
  throw new Error(`expected a 119-character line, got ${[...LINE].length}`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
