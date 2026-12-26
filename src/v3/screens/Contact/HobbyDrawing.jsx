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
  code: (
    <>
      <rect x="4" y="14" width="92" height="70" rx="9" fill="#1c1a19" />
      <path
        fill="none"
        stroke="#a5e8c0"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M32 36L18 49l14 13M68 36l14 13-14 13M56 30L44 68"
      />
    </>
  ),
};

const HobbyDrawing = ({ name }) => (
  <svg viewBox="0 0 100 96" aria-hidden="true">
    {DRAWINGS[name]}
  </svg>
);

export default HobbyDrawing;
