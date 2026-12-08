import { mkdirSync, writeFileSync } from "node:fs";

// One system-prompt line for AI coding agents (154 characters, under the
// 200-character gate). It targets the hallucinated-API failure mode and
// closes the loop the agent would otherwise skip: verify the real signature
// in the installed package or docs before calling, and never invent an
// argument or method you have not seen. Written to be pasted unchanged
// into a system prompt or CLAUDE.md.
const ENTRY =
  "Before calling any library function, verify its real signature in the installed package or docs, and never invent an argument or method you have not seen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
