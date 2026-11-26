import { mkdirSync, writeFileSync } from "node:fs";

// One deadpan excuse, written to /output/entry.txt exactly as-is.


const line = "All tests passed because the product never ran; it just nodded at every test and clocked out early.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
