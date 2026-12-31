import { Preview, Profile, Site } from '../Profile';
import './leetcode.css';

// The ring is split the way the solved questions are.
const Ring = ({ levels, solved }) => {
  let before = 0;
  return (
    <svg className="ring" viewBox="0 0 100 100">
      {levels.map(([level, count]) => {
        const start = before;
        const share = (count / solved) * 100;
        before += share;
        return (
          <circle
            key={level}
            className={`ring-${level.toLowerCase()}`}
            cx="50"
            cy="50"
            r="46.5"
            pathLength="100"
            style={{ '--start': start, '--share': share }}
          />
        );
      })}
    </svg>
  );
};

const levelsOf = ({ easy, medium, hard }) => [
  ['Easy', easy],
  ['Medium', medium],
  ['Hard', hard],
];

export const LeetCodePreview = (data) => (
  <Preview {...data}>
    <Ring levels={levelsOf(data)} solved={data.solved} />
  </Preview>
);

const LeetCode = ({ id, href, label, user, solved, easy, medium, hard }) => {
  const levels = levelsOf({ easy, medium, hard });
  const most = Math.max(easy, medium, hard);
  return (
    <Profile id={id} href={href}>
      <Site name={label} user={user} />
      <div className="solved">
        <Ring levels={levels} solved={solved} />
        <p>
          <b>{solved}</b> solved
        </p>
      </div>
      <div className="levels">
        {levels.map(([level, count]) => (
          <div key={level} className={`level-row ring-${level.toLowerCase()}`}>
            <span>{level}</span>
            <b>{count}</b>
            <i style={{ '--share': count / most }} />
          </div>
        ))}
      </div>
    </Profile>
  );
};

export default LeetCode;
