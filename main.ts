// Cat Hotel Review: One Line, No Mercy
// Writes one original one-line hotel review, in a cat's voice, to entry.txt.
// The line is a fixed string authored for this entry: three hotel services
// (spa, minibar, bellhop) rated the way a guest would rate a stay, with the
// punch carried in the final clause.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "The spa is a warm laptop, the minibar is a dripping tap, and the bellhop sleeps in my bed \u2014 one star, would shed again.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
