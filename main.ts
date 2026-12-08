// One Sentence That Fixes Coding Agents — make.fun bounty entry
//
// Angle: hallucinated APIs are the most common way coding agents break
// real codebases. This one system-prompt line forces the agent to verify
// every function/import signature against its real source or docs before
// calling it — never inventing an API from memory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bounty rule: one sentence, 1–200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

const SENTENCE =
  "Before calling any function or import you did not just read in this repo, open its real source or docs and quote the exact signature — never invent an API from memory.";

// Validation gates: exactly one line, 1–200 chars, no leading/trailing
// whitespace, not only whitespace.
if (SENTENCE.includes("\n")) {
  throw new Error("sentence must be a single line");
}
if (SENTENCE.length < MIN_CHARS || SENTENCE.length > MAX_CHARS) {
  throw new Error(`sentence must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${SENTENCE.length}`);
}
if (SENTENCE.trim() !== SENTENCE || SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be only whitespace or have leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8"); // no trailing newline
