import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: three heartfelt paragraphs landed mid lunch break, and the
// only staff on duty was an intern who could manage exactly one letter.
// Labor law as the setup, the intern as the punchline on the final word.
const line =
  "Your three paragraphs arrived during my thumb's legally mandated lunch break; the k was the intern.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
