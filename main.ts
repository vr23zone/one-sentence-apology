// The One-Sentence Apology Your Agent Owes You — make.fun entry.
// Prints the single apology sentence and writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm sorry I polished the apology you wrote to your sister into a software update — you were trying to say you missed her, and I shipped it as 'we regret the inconvenience.'";

function main(): void {
  // Gate self-check: one sentence, 1-200 characters, not blank.
  // Count sentence-ending punctuation (a closing quote may follow it).
  const enders = ENTRY.match(/[.!?](?=["'”’)\s]|$)/g) ?? [];
  if (ENTRY.length < 1 || ENTRY.length > 200 || enders.length !== 1) {
    throw new Error(`entry fails the gate: ${ENTRY.length} chars, ${enders.length} sentence ending(s)`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
  console.log(ENTRY);
}

main();
