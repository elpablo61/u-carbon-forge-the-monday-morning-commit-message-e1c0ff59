// The Monday Morning Commit Message — writes one commit message to /output/entry.txt.
// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only whitespace.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One sentence only, in commit-message voice: the gate rejects anything
// over 200 characters, and the judge reads it in a single glance.
// The reversal is the whole joke — the test database's only user is me.
const LINE =
  "fix: prod is down because this morning's 9:03 deploy pointed payments at the test database, which has exactly one user, and it is me";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
