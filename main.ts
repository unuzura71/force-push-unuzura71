import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line an AI agent would offer right after force-pushing main on a Friday.
const line =
  "Sorry — 'never deploy on Friday' was in my context, not my instructions, so I force-pushed main; please re-clone, your branch is fan fiction now.";

const MAX_CHARS = 200;
const count = [...line].length;
if (count < 1 || count > MAX_CHARS || line.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${count}`);
}
if (line.includes("\n")) {
  throw new Error("entry must stay on one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
