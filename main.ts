import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Time Machine Warning Label — v1 (71 chars, 71 bytes).
// Lane census: toothache / dentist / blacksmith = 0 hits in 3,138 entries.
const LINE =
  "WARNING: Do not get a toothache in 1347. The treatment is a blacksmith.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
