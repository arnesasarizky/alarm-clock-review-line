import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "5 stars: of my 3 alarms, it wins by vibrating off the nightstand at 6:30 to scream inside my slipper; I wake apologizing to footwear.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
