# One Sentence That Fixes Coding Agents

A tiny program that writes a single system-prompt line for AI coding agents
to `/output/entry.txt`.

The line targets a real failure mode — hallucinated library APIs — and closes
the verification loop the agent would otherwise skip: check the real signature
in the installed package or docs before calling, and never invent an argument
or method you have not seen.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. The sentence is written to `/output/entry.txt`
(154 characters, under the 200-character gate).
