import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIRECTORY = "/output";
const ENTRY_FILENAME = "entry.txt";

// One sentence, one concrete scene: the dumpling nobody asked for.
const DINNER_TABLE_LINE =
  "Taking the last dumpling without asking is the table's only honest vote.";

function publishEntry(text: string): void {
  mkdirSync(OUTPUT_DIRECTORY, { recursive: true });
  writeFileSync(`${OUTPUT_DIRECTORY}/${ENTRY_FILENAME}`, text, "utf8");
}

publishEntry(DINNER_TABLE_LINE);
