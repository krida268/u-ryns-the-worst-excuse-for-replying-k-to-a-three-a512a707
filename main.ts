const { mkdirSync: makeDir, writeFileSync: putFile } = await import("node:fs");
const plea = "My keyboard caps me at 40 letters a day, and I'd already spent 39 arguing with my mom about soup — your three paragraphs lost to soup."; const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; makeDir(outDir, { recursive: true }); putFile(outDir + "/entry.txt", plea + "\n", "utf8");
