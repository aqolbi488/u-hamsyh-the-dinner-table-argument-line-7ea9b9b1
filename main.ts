import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Taking the last dumpling without asking is not rude, it is the table's only honest vote.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
