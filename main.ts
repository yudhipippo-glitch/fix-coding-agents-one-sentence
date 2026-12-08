import { mkdirSync, writeFileSync } from "node:fs";

// One system-prompt line for AI coding agents: it targets the hallucinated-API
// failure mode and closes the verification loop the agent would otherwise skip.
const ENTRY =
  "Before calling any library function, verify its real signature in the installed package or docs, and never invent an argument or method you have not seen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
