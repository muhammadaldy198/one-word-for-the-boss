import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One word, written exactly once, no trailing newline.
// Goalpost: the bar the boss keeps moving, in one word.
// Every time you nearly reach it, the post moves — that is the job.
const target = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(target, "Goalpost", "utf8");
chmodSync(target, 0o644);
