const PATHS = {
  mobile: (
    <>
      <rect x="9" y="3" width="14" height="26" rx="3.5" />
      <path d="M14 25h4" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="5" width="26" height="22" rx="3" />
      <path d="M3 12h26M7.5 8.5h.01M11.5 8.5h.01" />
    </>
  ),
  backend: (
    <>
      <rect x="4" y="4" width="24" height="10" rx="2.5" />
      <rect x="4" y="18" width="24" height="10" rx="2.5" />
      <path d="M9 9h.01M9 23h.01M15 9h8M15 23h8" />
    </>
  ),
  ai: (
    <>
      <rect x="5" y="10" width="22" height="17" rx="4" />
      <path d="M16 10V5M12 17v2.5M20 17v2.5M2 17v4M30 17v4" />
      <circle cx="16" cy="4" r="1.4" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="7" width="26" height="18" rx="3" />
      <path d="M4 9l12 9 12-9" />
    </>
  ),
  up: <path d="M16 27V5M7 14l9-9 9 9" />,
};

function Icon({ name, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

export default Icon;
