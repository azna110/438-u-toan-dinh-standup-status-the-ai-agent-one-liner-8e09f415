import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "Shipped 200 lines nobody asked for; working on deleting 199 of them; blocked by my own confidence score of 0.98.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
