// Aldoria in Figures — the hand-in program (Node 22, standard library only).
//
// The site is plain static files under app/: index.html, one stylesheet,
// and four ES modules (data, charts, views, router). Nothing it runs,
// styles or shows loads over the network, and there is no build step.
//
// This program hands the site in: it copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json
// there with the vendored make.fun library, which the sealed scorer
// rebuilds byte for byte. Keep vendor/makefun-frontend.ts unchanged.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader, MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Clear only the contents of a previous run, never the directory itself:
// the grader owns /output and the program must not delete it.
mkdirSync(out, { recursive: true });
for (const entry of ["app", "screenshots", "dossier.json"]) {
  const target = join(out, entry);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}

cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots of 256 KiB each, at most
// 993 files and directories totalling 16 MiB under app/, and a dossier
// text of at most 160 KiB.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
