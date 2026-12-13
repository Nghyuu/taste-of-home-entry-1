import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One home recipe line: a named dish and the single trick that makes
// it taste like home.
const line: string =
  "Dad's roast potatoes: parboil, shake the colander till edges fluff, then roast in sizzling beef dripping at 220°C — he called that rattle 'seasoning' and guarded the crispy bits like rent money.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
