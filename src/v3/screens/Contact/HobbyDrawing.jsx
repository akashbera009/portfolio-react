// The drawings on the phone, see data/hobbies.js
const DRAWINGS = {
  crane: (
    <>
      <path fill="#d9d4cc" d="M47 60L66 8 70 62Z" />
      <path fill="#fff" d="M34 62L36 12 64 64Z" />
      <path fill="#efe9df" d="M64 60L98 32 70 74Z" />
      <path fill="#fff" d="M40 60L14 34 3 46 13 44 34 74Z" />
      <path fill="#cfc8bd" d="M14 34L3 46 13 44Z" />
      <path fill="#e2dbd0" d="M34 74L40 58 66 58 70 74 52 84Z" />
      <path fill="#f7f3ec" d="M40 58H66L52 84Z" />
    </>
  ),
  camera: (
    <>
      <path fill="#1c1a19" d="M34 24l5-9h22l5 9h20q8 0 8 8v42q0 8-8 8H14q-8 0-8-8V32q0-8 8-8z" />
      <circle cx="50" cy="52" r="23" fill="#f7f7f8" />
      <circle cx="50" cy="52" r="18" fill="#234a9c" />
      <circle cx="50" cy="52" r="10" fill="#0d1f47" />
      <path fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" d="M39 47a12 12 0 0 1 10-7" />
      <circle cx="83" cy="34" r="3.4" fill="#ffb35c" />
    </>
  ),
  knight: (
    <>
      <path
        fill="#1c1a19"
        d="M33 70C32 56 48 51 47 39 42 44 36 45 32 47L25 54Q20 55 15 48 13 44 16 40L31 21 33 7 43 14C64 13 77 34 71 70Z"
      />
      <path fill="#4a4540" d="M43 14C64 13 77 34 71 70H62C68 42 60 24 43 14Z" />
      <circle cx="37" cy="27" r="2.8" fill="#fff" />
      <path fill="#1c1a19" d="M30 73H74L79 82H25Z" />
      <rect x="19" y="84" width="66" height="9" rx="3" fill="#1c1a19" />
    </>
  ),
  badminton: (
    <>
      <g transform="rotate(-38 38 38)">
        <path stroke="#1c1a19" strokeWidth="4" d="M38 62V84" />
        <path stroke="#c4452f" strokeWidth="7.5" strokeLinecap="round" d="M38 84V104" />
        <ellipse cx="38" cy="34" rx="21" ry="27" fill="#ffffff59" />
        <path
          stroke="#fff"
          strokeWidth="1.5"
          d="M24 15V53M31 9V59M38 7V61M45 9V59M52 15V53M20 20H56M17 27H59M17 34H59M17 41H59M20 48H56"
        />
        <ellipse cx="38" cy="34" rx="21" ry="27" fill="none" stroke="#1c1a19" strokeWidth="4.5" />
      </g>
      <g transform="translate(77 27) rotate(28)">
        <path fill="#fff" d="M-6 9L-15-16-8-13-4-19 0-14 4-19 8-13 15-16 6 9Z" />
        <path fill="none" stroke="#8d9a93" strokeWidth="1.6" d="M-3 8L-7-12M3 8L7-12M0 8V-13M-11-5H11" />
        <path fill="#c4452f" d="M-7 8H7V12A7 7 0 0 1-7 12Z" />
      </g>
    </>
  ),
};

const HobbyDrawing = ({ name }) => (
  <svg viewBox="0 0 100 96" aria-hidden="true">
    {DRAWINGS[name]}
  </svg>
);

export default HobbyDrawing;
