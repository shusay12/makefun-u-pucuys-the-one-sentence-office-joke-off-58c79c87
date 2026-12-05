// The One-Sentence Office Joke-Off — entry program.
//
// Node 22, standard library only, no network access. Running this file
// writes one original office-life joke, exactly one sentence, to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when that is set).
//
// The joke: a whole meeting spent arguing passionately on mute, which HR
// then reframes as a strength on the performance review.

import { mkdirSync, writeFileSync} from "node:fs";
import { join} from "node:path";

const JOKE =
  "I spent an entire meeting passionately arguing my point on mute, so HR listed it on my performance review as excellent listening skills.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

function check(joke: string): void {
  if (joke.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (joke.length < MIN_CHARS || joke.length > MAX_CHARS) {
    throw new Error(
      `joke must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${joke.length}`,
);
  }
  const terminals = joke.match(/[.!?]/g)?? [];
  if (terminals.length!== 1 ||!joke.endsWith(".")) {
    throw new Error("joke must be exactly one sentence ending in a period");
  }
}

const outDir = process.env.OUTPUT_DIR?? "/output";
check(JOKE);
mkdirSync(outDir, { recursive: true});
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
