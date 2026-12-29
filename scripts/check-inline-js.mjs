import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const html = readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)];

if (scripts.length === 0) {
  throw new Error("No inline script blocks found in index.html");
}

for (const [index, match] of scripts.entries()) {
  const result = spawnSync(process.execPath, ["--check", "--input-type=commonjs"], {
    input: match[1],
    encoding: "utf8",
  });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout || `Inline script ${index + 1} failed syntax validation.\\n`);
    process.exit(result.status || 1);
  }
}

const inlineScripts = scripts.map((match) => match[1]).join("\\n");
for (const forbidden of [".innerHTML", ".outerHTML", "insertAdjacentHTML"]) {
  if (inlineScripts.includes(forbidden)) {
    throw new Error(`Unsafe HTML injection sink remains in inline script: ${forbidden}`);
  }
}

for (const required of ["textContent", "noopener noreferrer", "parsed.protocol === 'https:'"]) {
  if (!inlineScripts.includes(required)) {
    throw new Error(`Expected safe-rendering guard missing: ${required}`);
  }
}

process.stdout.write(`Validated ${scripts.length} inline script block(s) and safe-rendering guards.\\n`);
