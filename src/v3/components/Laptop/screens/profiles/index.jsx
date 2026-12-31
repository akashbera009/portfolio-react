// What the laptop shows on the opening, before the first project: one profile on
// its screen and the others small beside it, moved by screens/Showcase/opening.js.
// Text and order come from data/profiles.js. For a new profile, add its data
// there, a folder here, and a line in SCREENS and PREVIEWS.
import { profiles } from '../../../../data/profiles';
import GitHub, { GitHubPreview } from './github/GitHub';
import LeetCode, { LeetCodePreview } from './leetcode/LeetCode';
import LinkedIn, { LinkedInPreview } from './linkedin/LinkedIn';
import './previews.css';

const SCREENS = {
  github: GitHub,
  linkedin: LinkedIn,
  leetcode: LeetCode,
};
const PREVIEWS = {
  github: GitHubPreview,
  linkedin: LinkedInPreview,
  leetcode: LeetCodePreview,
};

const drawAll = (parts) =>
  profiles.map((data) => {
    const Part = parts[data.id];
    return <Part key={data.id} {...data} />;
  });

export const Previews = () => (
  <div className="previews" data-el="previews" aria-hidden="true">
    {drawAll(PREVIEWS)}
  </div>
);

const Profiles = () => <div className="profiles">{drawAll(SCREENS)}</div>;

export default Profiles;
