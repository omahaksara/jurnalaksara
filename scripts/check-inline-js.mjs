import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const html = readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)];

if (scripts.length === 0) throw new Error("No inline script blocks found.");

for (const [index, match] of scripts.entries()) {
  const result = spawnSync(process.execPath, ["--check", "--input-type=commonjs"], {
    input: match[1],
    encoding: "utf8",
  });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout || `Inline script ${index + 1} failed.\\n`);
    process.exit(result.status || 1);
  }
}

const inlineScripts = scripts.map((match) => match[1]).join("\\n");
for (const forbidden of [".innerHTML", ".outerHTML", "insertAdjacentHTML"]) {
  if (inlineScripts.includes(forbidden)) throw new Error(`Unsafe HTML sink remains: ${forbidden}`);
}

for (const required of ["textContent", "noopener noreferrer", "parsed.protocol === 'https:'"]) {
  if (!inlineScripts.includes(required)) throw new Error(`Missing safe-rendering guard: ${required}`);
}

for (const required of ['aria-live="polite"', 'role="status"', 'maxlength="2000"', "toLocaleLowerCase('id')"]) {
  if (!html.includes(required)) throw new Error(`Missing accessibility/input guard: ${required}`);
}

process.stdout.write(`Validated ${scripts.length} inline script block(s), safe rendering, accessibility, and input guards.\\n`);
