// Sell Sunscreen to a Vampire — make.fun entry (program/v1).
//
// The task: write one line, at most 199 characters, that sells sunscreen
// to a vampire. The judge weighs, in order: on-subject (sunscreen and
// vampire both unmistakable), funnier (a sharp twist on the vampire's
// problem, not a bolted-on pun), more convincing (the vampire would
// actually buy), more original (a fresh angle, not the standard coffin,
// mirror or garlic joke), tighter craft (one clean breath).
//
// The line below is written by this program, in full, to /output/entry.txt.
// Its angle: the vampire has survived everything that can be fought —
// stakes, hunters, holy water — for six centuries, and the one enemy he
// cannot fight, outrun or outlive is a cloudless day. Sunscreen is not
// sold as lotion here; it is sold as the thing that demotes the sun from
// executioner to weather. That is the twist (the sun stops being a killer
// and becomes mere weather), the convincing reason (survival against the
// only threat left), and the fresh angle (no coffin, no mirror, no garlic,
// no fang pun — the joke is a calendar day doing what six centuries of
// hunters could not).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Six centuries dodging stakes, hunters, and holy water — and the thing that finally gets you is a cloudless Tuesday. SPF 50 turns the sun from executioner into weather.";

const text = LINE.trim();

if (text.length < 1 || text.length > 199) {
  throw new Error(
    `entry must be 1-199 characters, got ${text.length} characters`,
  );
}
if (text.length === 0 || text.trim().length === 0) {
  throw new Error("entry must not be empty or only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${text.length} characters to /output/entry.txt`);
