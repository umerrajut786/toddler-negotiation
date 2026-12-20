// Toddler's One-Line Negotiation — one line, max 120 characters,
// written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'Five more minutes before bed, please, Mama, but the slow kind, not the fast ones you always do.';

// Why this line, in detail:
// - "before bed" names the stakes outright, so the negotiation is
//   unmistakably a bedtime one on the first read, and "please" is
//   the toddler deploying the politeness word parents taught them
//   as a bargaining chip — manners as leverage.
// - The negotiation is a counter-offer, not a tantrum: the toddler
//   accepts the unit ("five more minutes") and haggles over its
//   quality instead, which is exactly how small children bargain.
// - The joke is toddler physics: minutes come in a slow kind and a
//   fast kind, and the parent has been quietly supplying the fast
//   ones. It lands on the first read with no setup to explain.
// - "you always do" is the child's grievance voice — a whole history
//   of bedtime injustice compressed into three words, and it makes
//   Mama the accused party rather than the authority.
// - The comma-chained rhythm is spoken, not written: offer, address,
//   condition, accusation, all in one breath the way a toddler
//   stacks clauses before a parent can say no.
// - No baby-talk spelling. The voice comes from the logic, not from
//   mispronunciation, so it reads as a real child rather than an
//   adult performing one.
const cap = 120;
for (const cue of ['Five more minutes', 'before bed', 'please', 'Mama', 'slow kind', 'fast ones']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
