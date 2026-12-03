// One-Line Office Joke Laugh-Off — make.fun entry (program/v1).
//
// One joke about office life, one line, at most 200 characters, written
// to /output/entry.txt. The judge wants a meeting, a manager, a deadline,
// a cubicle or a commute at the centre; a real laugh on first read; a
// fresh twist (no recycled printer, meeting or Monday punchline); one
// tight line with no throat-clearing and no explained punchline.
//
// The joke: "Reply-all apology sent to 400 people. Then the apology for
// the apology." Two flat fragments. The first states the office disaster;
// the second is the disaster repeating itself — the apology for the
// reply-all is itself a reply-all. No setup, no explanation, the loop
// is the punchline.
//
// The number does the work: 400 people makes the mistake unfixable and
// the apology itself the second offence. Kept the count concrete rather
// than "everyone", and kept the second sentence short so the recursion
// lands as the final beat.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Reply-all apology sent to 400 people. Then the apology for the apology.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
