// Updates the GitHub and LeetCode numbers shown on the /v3 opening.
// Run with `npm run refresh:profiles`, then check the change and commit it.
// Nothing is written unless every number was found.
import { writeFile } from 'node:fs/promises';

const GITHUB = 'akashbera009';
const LEETCODE = 'AKASH_BERA';
const FILE = new URL('../src/v3/data/profileStats.json', import.meta.url);

async function get(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response;
}

function number(value, name) {
  const result = Number(String(value ?? '').replaceAll(',', '') || NaN);
  if (!Number.isInteger(result)) throw new Error(`Could not read ${name}`);
  return result;
}

async function github() {
  const user = await (await get(`https://api.github.com/users/${GITHUB}`)).json();
  // The yearly graph is not in the public API, only on the profile page.
  const page = await (await get(`https://github.com/users/${GITHUB}/contributions`)).text();
  const days = [...page.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d)"/g)]
    .map(([, date, level]) => ({ date, level }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 360) throw new Error('Could not read the GitHub contribution graph');
  return {
    repositories: number(user.public_repos, 'GitHub repositories'),
    contributions: number(page.match(/([\d,]+)\s+contributions?\s+in/)?.[1], 'GitHub contributions'),
    days: days.map(({ level }) => level).join(''), // one digit per day, 0 to 4, from a Sunday
  };
}

async function leetcode() {
  const query = `query ($name: String!) {
    matchedUser(username: $name) { submitStatsGlobal { acSubmissionNum { difficulty count } } }
  }`;
  const response = await get('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'content-type': 'application/json', referer: 'https://leetcode.com' },
    body: JSON.stringify({ query, variables: { name: LEETCODE } }),
  });
  const counts = (await response.json()).data?.matchedUser?.submitStatsGlobal.acSubmissionNum ?? [];
  const count = (level) =>
    number(counts.find(({ difficulty }) => difficulty === level)?.count, `LeetCode ${level}`);
  return { solved: count('All'), easy: count('Easy'), medium: count('Medium'), hard: count('Hard') };
}

const stats = {
  updated: new Date().toISOString().slice(0, 10),
  github: await github(),
  leetcode: await leetcode(),
};
await writeFile(FILE, `${JSON.stringify(stats, null, 2)}\n`);
console.log(stats);
