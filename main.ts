import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Update: Maya's five-minute login-button fix is done — three days, 41 files, and one billing system later, it logs her in and invoices her for the privilege.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
