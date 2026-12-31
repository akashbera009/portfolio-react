// Finds broken tracking in version 3: events that are no longer sent, that are sent but not
// in the list, or that ANALYTICS.md does not mention. Run with `npm run check:analytics`.
import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTS } from '../src/v3/analytics/events.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = join(root, 'src/v3');
const files = (await readdir(source, { recursive: true }))
  .filter((name) => /\.jsx?$/.test(name) && name !== join('analytics', 'track.js'))
  .map((name) => join(source, name));

const problems = [];
const sent = new Set();
for (const file of files) {
  const code = (await readFile(file, 'utf8')).replace(/\/\*[\s\S]*?\*\/|(^|\s)\/\/.*$/gm, '$1');
  for (const [, name] of code.matchAll(/\btrack\(\s*(?:'([^']*)')?/g)) {
    const place = relative(root, file);
    if (!name) problems.push(`${place}: write the event's name in the call, as track('name')`);
    else if (!(name in EVENTS)) problems.push(`${place}: "${name}" is not in analytics/events.js`);
    else sent.add(name);
  }
}

const guide = await readFile(join(source, 'ANALYTICS.md'), 'utf8');
for (const name of Object.keys(EVENTS)) {
  if (!sent.has(name)) problems.push(`"${name}" is in analytics/events.js but never sent`);
  if (!guide.includes(`\`${name}\``)) problems.push(`"${name}" is missing in src/v3/ANALYTICS.md`);
}

if (problems.length) {
  console.error(`Analytics check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Analytics check passed: ${sent.size} events.`);
