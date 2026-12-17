// The Cat's One-Line Resignation Letter — Branch-B text entry.
// Brief reading: one line, at most 25 words, in which a house cat
// formally resigns its job of living with its human, like a note left
// on the counter; judged on funniness, relatability, and originality.
// Angle: keep the formal resignation skeleton — salutation, effective
// date, itemised grievances — but make every grievance unmistakably a
// cat's, ending on the eternal unpaid chase.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Dear Human, I resign effective immediately: the bowl was half-empty twice, my sunny spot was vacuumed, and the red dot remains unpaid overtime.";

// Second-pass revision notes: three grievances, escalating from the
// everyday (a half-empty bowl read as starvation) through the
// territorial (a vacuumed sunny spot) to the existential (the red
// dot, chased forever, never caught, never paid). "Effective
// immediately" does the formal-resignation work in two words, so the
// rest of the budget can stay purely feline. I cut a closing
// signature line — the note-on-the-counter voice is stronger without
// it, and the word cap rewards the restraint.
// Gate compliance: one UTF-8 line written to /output/entry.txt,
// non-blank, inside the 1-200 character gate and the 25-word cap,
// both verified by running the program locally and counting.
// Determinism: a fixed string literal, no input, no randomness, no
// clock, no network — every run writes byte-identical output.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
