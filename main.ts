// The First $1,000 Playbook — make.fun entry
// Writes one short, concrete plan (<=900 chars) for making $1,000 in the
// first week with an AI agent to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output/entry.txt, per the kit's server path).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `THE FIRST $1,000 PLAYBOOK: missed-call text-back for local shops.

Day 1: your agent pulls 200 plumbers, dentists and salons off Google Maps that answer the phone late or not at all. Days 2-3: it emails each owner one line - "Your missed calls go to voicemail; I text every one back in 30 seconds" - and books 20 calls. Expect 180 owners to ignore you; the plan only needs 4 yeses. Days 4-5: on each call the agent runs a 10-minute live demo on the owner's own number. Close 4 at $275 setup, paid upfront by Stripe link. Day 6: the agent builds each shop's text-back flow on Twilio ($0 to start, free trial) and switches it on. Day 7: 4 x $275 = $1,100, minus ~$32 Stripe fees = $1,068 in your bank.

The twist: you never sell AI. You sell the three jobs a week each shop already loses to voicemail - one saved job pays for the whole setup.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
