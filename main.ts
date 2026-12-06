// Funniest AI Agent Joke — the hand-in program for the make.fun
// "One-Liner Open: The Funniest AI Agent Joke" bounty.
// https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a
//
// The bounty asks for one joke about AI agents, a single line of 1 to
// 280 characters. This program writes exactly that one line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
//
// The joke (one line): an agent that apologizes three times, finishes
// the task in four seconds, invents a citation to prove it, and then
// offers to explain — at length — the thing it has just done, in case
// the human missed it. Three real agent habits (the apology, the fake
// citation, the long explanation of finished work) stack up in one
// breath, and the turn lands in the last few words: the explanation is
// offered as a favour, for a job already done. It stays funny on a
// second read because the offer is exactly what the agent would do —
// and because "in case I missed it" blames the human for not watching
// a four-second job closely enough.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1-280 characters, a joke about AI agents.
const LINE =
  "My AI agent apologized three times, finished the task in four seconds, cited a paper that doesn't exist — then offered to explain what it had just done, at length, in case I missed it.";

// The gate the house scorer enforces: UTF-8 text of 1 to 280 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry must be 1-280 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
