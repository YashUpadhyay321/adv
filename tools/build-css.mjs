/* ==========================================================================
   build-css — joins and minifies the stylesheets the pages load.

   Edit the readable files in /css, then run:   node tools/build-css.mjs

     variables + global + components + style + responsive → css/site.min.css
     mobile                                              → css/mobile.min.css
   ========================================================================== */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const CSS = join(dirname(fileURLToPath(import.meta.url)), "..", "css");
const bundles = {
  "site.min.css": ["variables", "global", "components", "style", "responsive"],
  "mobile.min.css": ["mobile"],
};

/* Comments and whitespace only; quoted strings are left untouched */
function minify(css) {
  return css
    .split(/(\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/)
    .map((part, i) =>
      i % 2
        ? part.startsWith("/*") ? "" : part
        : part.replace(/\s+/g, " ").replace(/ ?([{};,]) ?/g, "$1").replace(/;}/g, "}")
    )
    .join("")
    .replace(/;\s*}/g, "}")
    .trim();
}

for (const [out, parts] of Object.entries(bundles)) {
  const source = parts.map((p) => readFileSync(join(CSS, `${p}.css`), "utf8")).join("\n");
  const min = minify(source);
  writeFileSync(join(CSS, out), min + "\n");
  console.log(`${out}: ${Math.round(source.length / 1024)} KB → ${Math.round(min.length / 1024)} KB`);
}
