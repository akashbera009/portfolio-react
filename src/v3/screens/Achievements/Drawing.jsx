// One drawing per sticker, made for this page: no official logos. Each fills a box
// ten times the sticker's `size` in data/achievements.js.
const INK = '#1c1a19';
const GREY = '#a9a5a0';

const at = (radius, angle) =>
  `${(85 + radius * Math.cos(angle)).toFixed(1)} ${(85 + radius * Math.sin(angle)).toFixed(1)}`;

// The wavy edge of the seal
const WAVES = 18;
const WAVY = Array.from({ length: WAVES }, (_, i) => {
  const step = (2 * Math.PI) / WAVES;
  return `${i ? '' : `M${at(79, 0)}`}Q${at(91, (i + 0.5) * step)} ${at(79, (i + 1) * step)}`;
}).join('');

// 300 dots, one per team: 10 rows of 30
const TEAMS = Array.from({ length: 10 }, (_, row) => `M26 ${176 + row * 6.4}h308`).join('');
const DOT_GAP = 308 / 29;

// Lines of text on the paper; the last one is shorter
const Lines = ({ x, y, count }) =>
  Array.from({ length: count }, (_, i) => (
    <rect key={i} x={x} y={y + i * 6} width={i === count - 1 ? 29 : 49} height="2.6" fill={GREY} />
  ));

const Rank = () => (
  <>
    <rect width="360" height="250" rx="26" fill="#fff" />
    <rect x="9" y="9" width="342" height="232" rx="19" fill={INK} />
    <g fill="#ffb35c">
      <text x="20" y="126" fontSize="122" letterSpacing="-6">15</text>
      <text x="183" y="66" fontSize="40">th</text>
    </g>
    <g fill="#fff">
      <text x="185" y="102" fontSize="25">of 300+</text>
      <text x="185" y="130" fontSize="25">teams</text>
      <text x="21" y="161" fontSize="20">AceHack 4.0</text>
    </g>
    <path
      d={TEAMS}
      fill="none"
      stroke="#7d756e"
      strokeWidth="4"
      strokeLinecap="round"
      strokeDasharray={`0 ${DOT_GAP}`}
    />
    <circle cx={26 + 14 * DOT_GAP} cy="176" r="4.6" fill="#ffb35c" />
  </>
);

const Clock = () => (
  <>
    <circle cx="85" cy="85" r="85" fill="#fff" />
    <circle cx="85" cy="85" r="78" fill="#ffe95c" />
    <g fill={INK} textAnchor="middle">
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x="82"
          y="12"
          width="6"
          height={i % 3 ? 9 : 15}
          transform={`rotate(${i * 30} 85 85)`}
        />
      ))}
      <text x="85" y="89" fontSize="54" letterSpacing="-2">12h</text>
      <text x="85" y="111" fontSize="16">DUHacks 2.0</text>
    </g>
  </>
);

const Crew = () => (
  <g textAnchor="middle">
    <rect width="130" height="180" rx="15" fill="#fff" />
    <rect x="6" y="6" width="118" height="168" rx="10" fill="#61dafb" />
    <rect x="45" y="16" width="40" height="9" rx="4.5" fill="#fff" />
    <text x="65" y="92" fontSize="29" fill={INK}>CREW</text>
    <rect x="6" y="116" width="118" height="42" fill={INK} />
    <text x="65" y="143" fontSize="14.5" fill="#fff">AceHack 3.0</text>
  </g>
);

const Paper = () => (
  <>
    <rect width="140" height="185" rx="4" fill="#fbfaf8" />
    <rect x="16" y="16" width="108" height="7" fill={INK} />
    <rect x="32" y="28" width="76" height="7" fill={INK} />
    <Lines x={16} y={48} count={8} />
    <Lines x={75} y={48} count={3} />
    <path d="M75 80q6-13 12 0t12 0t12 0t12 0" fill="none" stroke="#1fa6cc" strokeWidth="4" />
    <Lines x={16} y={104} count={11} />
    <Lines x={75} y={98} count={12} />
    <g transform="rotate(-14 70 122)">
      <rect x="6" y="98" width="128" height="44" rx="5" fill="#fbfaf8" stroke="#b95013" strokeWidth="4.5" />
      <text x="70" y="126" textAnchor="middle" fontSize="14.5" fill="#b95013">Under review</text>
    </g>
  </>
);

const Fest = () => (
  <g fill="#fff" textAnchor="middle">
    <rect width="340" height="120" rx="60" />
    <rect x="7" y="7" width="326" height="106" rx="53" fill="#4a82ee" />
    <path d="M9 74H331A53 53 0 0 1 280 113H60A53 53 0 0 1 9 74Z" fill="#234a9c" />
    <text x="170" y="65" fontSize="47" letterSpacing="-1.5">TechUtopia</text>
    <text x="170" y="98" fontSize="17">College fest website</text>
  </g>
);

const Seal = () => (
  <g fill="#fff" textAnchor="middle">
    <path d={`${WAVY}Z`} />
    <circle cx="85" cy="85" r="72" fill="#22a06b" />
    <circle cx="85" cy="85" r="65" fill="none" stroke="#fff" strokeWidth="2" />
    <text x="85" y="97" fontSize="74">C</text>
    <text x="85" y="122" fontSize="15.5" fill="#ffe95c">Elite + Gold</text>
  </g>
);

const Python = () => (
  <>
    <rect width="200" height="75" rx="14" fill="#fff" />
    <rect x="5" y="5" width="190" height="65" rx="10" fill="#bcd6ff" />
    <text className="is-code" x="100" y="46" textAnchor="middle" fontSize="25" fill={INK}>
      <tspan fill="#234a9c">import</tspan> joy
    </text>
  </>
);

const Cloud = () => (
  <g fill={INK} textAnchor="middle">
    <path
      d="M42 114a36 36 0 0 1-5-71A46 46 0 0 1 123 33a41 41 0 0 1 8 81Z"
      fill="#ff9a3c"
      stroke="#fff"
      strokeWidth="11"
      strokeLinejoin="round"
      paintOrder="stroke"
    />
    <text x="85" y="75" fontSize="27">SysOps</text>
    <text x="85" y="97" fontSize="15">AWS course</text>
  </g>
);

const Prompt = () => (
  <>
    <rect width="220" height="80" rx="13" fill="#fff" />
    <rect x="5" y="5" width="210" height="70" rx="9" fill={INK} />
    <text className="is-code" x="18" y="48" fontSize="23" fill="#fff">
      <tspan fill="#a5e8c0">&gt;</tspan> Claude Code
    </text>
  </>
);

const STRIP = ['#f07a1f', '#ffb35c', '#ffe95c', '#a5e8c0', '#61dafb', '#4a82ee'];
const Litmus = () => (
  <g fill={INK}>
    <rect width="200" height="95" rx="9" fill="#fff" />
    {STRIP.map((colour, i) => (
      <rect key={colour} x={9 + i * 30.6} y="9" width="28.6" height="22" fill={colour} />
    ))}
    <text x="10" y="66" fontSize="31" letterSpacing="-1">99.63</text>
    <text x="117" y="54" fontSize="14">percentile</text>
    <text x="117" y="69" fontSize="14">in Verbal</text>
    <text x="10" y="85" fontSize="13" fill="#5d5f64">eLitmus pH Test</text>
  </g>
);

const drawings = {
  rank: Rank,
  clock: Clock,
  crew: Crew,
  paper: Paper,
  fest: Fest,
  seal: Seal,
  python: Python,
  cloud: Cloud,
  prompt: Prompt,
  litmus: Litmus,
};

function Drawing({ name }) {
  const Art = drawings[name];
  return <Art />;
}

export default Drawing;
