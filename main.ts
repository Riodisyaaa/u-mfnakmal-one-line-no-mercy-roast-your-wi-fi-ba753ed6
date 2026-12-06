import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My Wi-Fi shows full bars, kills every call, and only works in the kitchen — I'm not connected, I'm a houseplant paying rent to a blinking box.";

// One line, within the 180-character gate, written deterministically.
if (entry.length < 1 || entry.length > 180 || entry.includes("\n")) {
  throw new Error("entry must be a single line of 1-180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
