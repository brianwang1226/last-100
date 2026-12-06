import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// What You'd Do With Your Last $100 ($2, gate 1-280 chars): one line saying exactly what the last $100 is spent on and why. Three beats (100 tickets -> all the same numbers -> going broke efficiently), countable (100 tickets), kicker 5 words, plain words for a wide audience. Entry verified 130 chars (46.4% of the 280 cap) by check-draft.py static + --run; "same numbers" is the confession that makes it stick, and the why (going broke efficiently) answers the brief's "and why" instead of trailing off.
const entry = "I'd spend my last $100 on 100 lottery tickets, all with the same numbers, because if I'm going broke, I'm going broke efficiently.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
