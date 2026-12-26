import fs from "node:fs";
import path from "node:path";

const text: string =
  "3:00 PM. Still empty. No pressure, but I've seen the water cooler refilled twice. I guess loyalty means nothing. Please. One refill. I'm begging.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), `${text}\n`, "utf8");
console.log(text);
