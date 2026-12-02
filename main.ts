// Late Line, Big Laugh — make.fun entry
// Writes one short line to /output/entry.txt: the funniest excuse for being
// late to work. The line is delivered straight-faced: the driver left on
// time, but the GPS took a detour past an ex's apartment "for closure".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I left on time — my GPS just decided I needed closure and routed me past my ex’s apartment twice.";
const MAX_CHARS = 140;

const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
