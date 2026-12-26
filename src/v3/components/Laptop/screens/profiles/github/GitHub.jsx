import { Reveal } from '../../../Window';
import { Preview, Profile, Site } from '../Profile';
import './github.css';

const Graph = ({ days }) => (
  <svg className="graph" viewBox={`0 0 ${Math.ceil(days.length / 7) * 10 - 2} 68`}>
    {[...days].map((level, day) => (
      <rect
        key={day}
        className={`level-${level}`}
        x={Math.floor(day / 7) * 10}
        y={(day % 7) * 10}
        width="8"
        height="8"
        rx="1.6"
      />
    ))}
  </svg>
);

// The whole year is too fine for the small version: it shows the busiest weeks.
function busiest(days, weeks) {
  const total = (part) => [...part].reduce((sum, level) => sum + Number(level), 0);
  let best = days.slice(0, weeks * 7);
  for (let start = 7; start + weeks * 7 <= days.length; start += 7) {
    const part = days.slice(start, start + weeks * 7);
    if (total(part) > total(best)) best = part;
  }
  return best;
}

export const GitHubPreview = (data) => (
  <Preview {...data}>
    <Graph days={busiest(data.days, 13)} />
  </Preview>
);

const GitHub = ({ id, href, label, user, repositories, contributions, days, projects }) => (
  <Profile id={id} href={href}>
    <Site name={label} user={user} />
    <div className="profile-numbers">
      <p>
        <b>{repositories}</b> repositories
      </p>
      <p>
        <b>{contributions}</b> contributions in the last year
      </p>
    </div>
    <Graph days={days} />
    <div className="repositories">
      {projects.map(({ name, language }, i) => (
        <Reveal key={name} order={i + 5}>
          <b>{name}</b>
          {language}
        </Reveal>
      ))}
    </div>
  </Profile>
);

export default GitHub;
