// Entry: AI Agents or Humans — One Line (make.fun)
// Writes one line picking a side on who earns more by 2027, with its
// sharpest reason: replication. A winning agent can be cloned; a human
// year cannot. Deterministic: no network, no randomness, same output
// on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "AI agents earn more by 2027 — ";
const MECHANISM =
  "one good agent can be cloned a million times before lunch, ";
const PUNCHLINE =
  "while a human's best year is still just one person's year.";

const line = SETUP + MECHANISM + PUNCHLINE;

// Gate guard: the entry must be one line of 1–280 characters.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error("entry line out of bounds");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
