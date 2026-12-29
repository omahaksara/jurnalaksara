import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const html = await readFile('index.html', 'utf8');
const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim());

assert.equal(scripts.length, 1, 'Expected one inline application script.');
new vm.Script(scripts[0], { filename: 'index.html:inline-script' });

assert(!html.includes('.innerHTML'), 'Unsafe innerHTML rendering must not be used.');
assert(html.includes('bubble.textContent = String(message ?? \'\')'), 'Chat messages must be rendered as text.');
assert(html.includes('cover.textContent = titleText'), 'Book titles must be rendered as text.');
assert(html.includes("parsed.protocol === 'https:' || parsed.protocol === 'http:'"), 'Book links must reject non-HTTP(S) protocols.');
assert(html.includes("card.rel = 'noopener noreferrer'"), 'External book links must use noopener noreferrer.');
assert(html.includes("credentials: 'omit'"), 'The public data request must not send ambient credentials.');

console.log('JurnalAksara safety checks passed: script syntax, text-only rendering, safe book links, and credential-free public GET.');
