// Grandma's Funniest One-Liner
// One line, at most 120 characters: the funniest text a grandma would send.
// Three beats, each landing in a single read: she does not need a ride,
// she needs witnesses her grandchild still exists, and there is a good
// sweater (which implies she has opinions about the others).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sweetie, I don't need a ride to church. I need witnesses you still exist. Sunday, 10 a.m. Wear the good sweater.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
