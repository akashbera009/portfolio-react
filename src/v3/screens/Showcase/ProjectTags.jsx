// The projects as tags on a rope: the current one can be read, the ones before and after
// it are far away and bring themselves to the front when clicked. tags.js moves them.
import { topics } from '../../data/topics';
import './tags.css';

const list = topics.flatMap(({ id, nav, projects }, topic) =>
  projects.map((project) => ({ id, nav, topic, ...project }))
);

// The hole, two strands through it, and the knot on the edge
const Eye = ({ which }) => (
  <svg className={`tag-eye tag-eye-${which}`} viewBox="0 0 26 34" aria-hidden="true">
    <circle cx="13" cy="25" r="6.6" fill="#0c0c0d" stroke="#c9cacf" strokeWidth="2.4" />
    <path d="M10.6 25 10 9M15.4 25 16 9" stroke="#0b0b0c" strokeWidth="6" strokeLinecap="round" />
    <path d="M10.6 25 10 9M15.4 25 16 9" stroke="#cfc3ae" strokeWidth="4" strokeLinecap="round" />
    <rect x="5.5" y="4" width="15" height="10" rx="5" fill="#cfc3ae" stroke="#0b0b0c" strokeWidth="1.2" />
    <path d="m9 12 3-6M13 12.4l3-6" stroke="#8d806c" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// `onPick` gets the step of the project and its name
const ProjectTags = ({ step, onPick }) => (
  <>
    <canvas className="rope" aria-hidden="true" />
    {list.map(({ id, nav, name, text, stack, topic }, i) => (
      <div key={`${id}-${name}`} className={`tag topic-${topic}`}>
        <div className="tag-text" aria-hidden="true">
          <h3>{name}</h3>
          <p>{text}</p>
          <p className="tag-stack">{stack}</p>
        </div>
        <button
          className="tag-far"
          tabIndex={i === step ? -1 : undefined}
          aria-label={`${nav}: ${name}`}
          onClick={() => onPick(i, `${id}: ${name}`)}
        >
          <small>{nav}</small>
          <strong>{name}</strong>
        </button>
        <Eye which="in" />
        <Eye which="out" />
      </div>
    ))}
  </>
);

export default ProjectTags;
