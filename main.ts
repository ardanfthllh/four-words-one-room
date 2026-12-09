// Four Words, One Room: The Line You Said Out Loud — make.fun entry ($2).
//
// The program writes a single line: one sentence of context, then the
// sentence that was actually said out loud in a room and regretted the
// instant it left the speaker's mouth. Because it happens on day one,
// the mistake is not just embarrassing — it lands in front of a boss
// the speaker has never met, in a room full of colleagues they have
// only just met, so the regret is immediate and total. It checks the line against the
// competition gate and writes it to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR / $OUTPUT_DIR when set, so it can be run and
// checked locally).
//
// Gate (from the kit): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space.
//
// The moment: it is the speaker's first day at this office, so there
// is no goodwill banked yet and no second chance to make a first
// impression — then the new boss walks in, the whole room goes quiet,
// and the speaker, trying to sound welcoming and still half in
// small-talk mode, greets the boss as if they were the new intern. The "wait" is the
// exact second the mistake lands: the room, the silence, and the
// realisation are all inside the line itself, no names needed. It is
// built to sound spoken, not written: a bright "Oh good", a dash, a
// mid-sentence correction, and a question that is really a plea.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, built from its two parts: one sentence of context, then
// the line as it was said, in quotes.
const context = "On my first day, the whole room went quiet when the new boss walked in.";
const spoken =
  "'Oh good, the intern's here \u2014 wait, you're my boss?'";

const entry = `${context} ${spoken}`;

// Gate check: 1-140 characters, not only white space, one line only.
const MAX_CHARS = 140;
if (entry.length < 1 || entry.length > MAX_CHARS) {
  throw new Error(
    `entry is ${entry.length} characters, gate allows 1-${MAX_CHARS}`,
  );
}
if (entry.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing white space");
}

// Resolve the output directory: the grader mounts /output; a local run
// may point elsewhere with an environment variable.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

// Never remove the output folder: the grader mounts it, and deleting it
// fails the run. Only create it when missing and overwrite the file.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(
  `Wrote ${entry.length}-character entry to ${join(outputDir, "entry.txt")}`,
);
console.log(entry);
