/* ==========================================================================
   sync-partials — OPTIONAL developer helper (not needed to run the site).

   The shared <head> assets, header, footer and script tags are written
   directly into every HTML page so the site works as plain static files.
   Edit the files in /partials, then run:

       node tools/sync-partials.mjs

   to copy them into every page between the markers:

       <!-- partial:header --> ... <!-- /partial:header -->

   {{root}} is replaced with "" or "../" depending on folder depth, and the
   navigation link matching <body data-page="..."> gets aria-current="page".
   ========================================================================== */

import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PARTIALS = ["head", "header", "footer", "scripts", "form"];

const partials = Object.fromEntries(
  PARTIALS.map((name) => [name, readFileSync(join(ROOT, "partials", `${name}.html`), "utf8").trimEnd()])
);

const pages = [
  ...readdirSync(ROOT).filter((f) => f.endsWith(".html")).map((f) => ({ file: join(ROOT, f), root: "" })),
  ...(existsSync(join(ROOT, "articles"))
    ? readdirSync(join(ROOT, "articles"))
        .filter((f) => f.endsWith(".html"))
        .map((f) => ({ file: join(ROOT, "articles", f), root: "../" }))
    : []),
];

let updated = 0;

for (const page of pages) {
  const { file } = page;
  let html = readFileSync(file, "utf8");
  /* An explicit <body data-root="/"> (e.g. 404.html) overrides the depth-based root */
  const root = (html.match(/<body[^>]*\sdata-root="([^"]*)"/) || [])[1] ?? page.root;
  const key = (html.match(/<body[^>]*\sdata-page="([^"]+)"/) || [])[1] || "";
  const before = html;

  for (const name of PARTIALS) {
    const pattern = new RegExp(`([ \\t]*)<!-- partial:${name} -->[\\s\\S]*?<!-- /partial:${name} -->`);
    html = html.replace(pattern, (_match, indent) => {
      let content = partials[name].replaceAll("{{root}}", root);
      if (name === "header" && key) {
        content = content.replaceAll(`data-nav="${key}"`, `data-nav="${key}" aria-current="page"`);
      }
      const body = content
        .split("\n")
        .map((line) => (line ? indent + line : line))
        .join("\n");
      return `${indent}<!-- partial:${name} -->\n${body}\n${indent}<!-- /partial:${name} -->`;
    });
  }

  if (html !== before) {
    writeFileSync(file, html);
    updated++;
  }
}

console.log(`sync-partials: ${updated} of ${pages.length} page(s) updated.`);
