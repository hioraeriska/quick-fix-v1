import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: the cheerful "done" announcement, then the escalation
// (three days, 41 files, a billing system) landing on the invoice punchline.
const announcement =
  "Update: Maya's five-minute login-button fix is done — ";
const fallout =
  "three days, 41 files, and one billing system later, it logs her in and invoices her for the privilege.";
const line = announcement + fallout;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
