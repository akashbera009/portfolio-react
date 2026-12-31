// The profiles on the opening laptop, also linked beside it and in the footer.
// The second one starts on the laptop, with the first on its left and the third on
// its right. To change the order or leave one out, edit this list. `id` picks the screen,
// see components/Laptop/screens/profiles/index.jsx.
import stats from './profileStats.json'; // updated by `npm run refresh:profiles`
import { profile } from './profile';

const { github, leetcode } = stats;
const connections = '2500+'; // LinkedIn does not share this publicly: update it by hand

// `proof` says what the screen shows, for screen readers. `short` is the number on
// the small version beside the laptop.
export const profiles = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/akashbera009',
    proof: `${github.repositories} repositories, ${github.contributions} contributions in the last year`,
    short: [github.contributions, 'contributions'],
    user: '@akashbera009',
    ...github,
    projects: [
      { name: 'YuktiVerse', language: 'JavaScript' },
      { name: 'Noto', language: 'TypeScript' },
      { name: 'Inventory Management', language: 'TypeScript' },
      { name: 'DWWP 2.0', language: 'C++' },
    ],
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/akash-bera-5a3009250',
    proof: `${connections} connections`,
    short: [connections, 'connections'],
    name: profile.name,
    headline: profile.role,
    connections,
    cover: { title: 'Software Engineer', email: profile.email },
    // `mark` is the small logo beside the name: its text and colour
    places: [
      { name: 'DianApps', mark: 'D', colour: '#26388f' },
      { name: 'University of Engineering & Management', mark: 'UEM', colour: '#b3202c' },
    ],
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: 'https://leetcode.com/u/AKASH_BERA/',
    proof: `${leetcode.solved} questions solved`,
    short: [leetcode.solved, 'solved'],
    user: '@AKASH_BERA',
    ...leetcode,
  },
];
