import { mkdirSync, writeFileSync } from "node:fs";

const line = "My life is flashing before my eyes, and honestly, it's mostly just screenshots of things you're never going to buy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
