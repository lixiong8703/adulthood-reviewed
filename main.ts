import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, a single line, a product review of being an
// adult, picked from 20 candidates by a pairwise knockout scored on the
// bounty's judge brief (product-review voice first, then real joke from a
// recognisable truth, specific experience, store-review energy, tightness).
// Runner-up, beaten in the final on the brief's second criterion (the sofa
// line is a familiar picture of exhaustion; the bin-day line is the more
// painfully honest admission): "One star: my idea of a wild night is
// falling asleep on the sofa before nine, fully dressed, lights on."
const LINE =
  "One star: the highlight of my week is bin day, and I now own strong opinions about bins.";

// Gate self-check, mirroring the sealed scorer's caps: the file must be
// UTF-8 text of 1-160 characters, a single line, at most 25 words, not
// only white space. Word count splits on whitespace; the entry has 18.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
