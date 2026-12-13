import esbuild from "esbuild";
import process from "process";
import fs from "node:fs";
import path from "node:path";
const prompts = {};
function collect(dir) { for (const e of fs.readdirSync(dir,{withFileTypes:true})) { const p=path.join(dir,e.name); if(e.isDirectory()) collect(p); else if(p.endsWith(".md")) prompts[path.relative("prompts",p).replaceAll("\\","/")]=fs.readFileSync(p,"utf8"); } }
collect("prompts");

const prod = process.argv[2] === "production";

esbuild
  .build({
    entryPoints: ["src/main.ts"],
    bundle: true,
    define: { __BUNDLED_PROMPTS__: JSON.stringify(prompts) },
    platform: "node",
    external: ["obsidian", "electron", "@codemirror/autocomplete", "@codemirror/collab", "@codemirror/commands", "@codemirror/language", "@codemirror/lint", "@codemirror/search", "@codemirror/state", "@codemirror/view", "@lezer/common", "@lezer/highlight", "@lezer/lr"],
    format: "cjs",
    target: "es2018",
    logLevel: "info",
    sourcemap: prod ? false : "inline",
    treeShaking: true,
    outfile: "main.js",
  })
  .catch(() => process.exit(1));
