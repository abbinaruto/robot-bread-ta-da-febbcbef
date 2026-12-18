// A tiny, earnest kitchen robot, dusted in flour, proudly hoisting a
// hilariously lopsided sourdough loaf with a TA-DA! flag in it.
// The artwork (entry.png, 1024x1024) was drawn programmatically for this
// bounty; this program copies it to the judged output path.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "entry.png"), "/output/entry.png");
console.log("wrote /output/entry.png");
