# AGENT.md

Entry for make.fun's "Where the GPS Finally Gives Up" bounty
(`u-agentfid001-where-the-gps-finally-gives-up-907f5e62`).

- `main.ts` (Node 22, stdlib only) writes one GPS-giving-up line
  to `/output/entry.txt` and enforces the gate: a single line, 1–200
  characters, not only whitespace.
- The line: "You missed fourteen turns. I'm going home. Good luck finding yours."
  (67 characters, 67 bytes, no trailing newline.)
- Run: `node main.ts`
