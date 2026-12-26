import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "I signed up for drizzle and light puddle duty, not a sideways waterfall auditioning for your meeting's dress code.";
const characters = [...sentence].length;
if (characters > 199) throw new Error(`sentence is ${characters} characters; gate is 200 with newline`);
if (sentence.includes("\n")) throw new Error("sentence must stay on one line");
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${sentence}\n`);
