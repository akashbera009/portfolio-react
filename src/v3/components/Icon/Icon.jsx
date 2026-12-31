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
  mouse: (
    <>
      <rect x="8" y="3" width="16" height="26" rx="8" />
      <path d="M16 9v5" />
    </>
  ),
  open: <path d="M9 23L23 9M11 9h12v12" />,
  search: (
    <>
      <circle cx="14" cy="14" r="9" />
      <path d="M21 21l7 7" />
    </>
  ),
  home: <path d="M4 15L16 5l12 10M7 13v14h6v-8h6v8h6V13" />,
  people: (
    <>
      <circle cx="12" cy="10" r="5" />
      <path d="M3 27v-3a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v3zM21 5.5a5 5 0 0 1 0 9M24 18a6 6 0 0 1 5 6v3" />
    </>
  ),
  jobs: (
    <>
      <rect x="3" y="10" width="26" height="17" rx="3" />
      <path d="M11 10V6h10v4M3 17h26" />
    </>
  ),
  chat: <path d="M12 5h8a9 9 0 0 1 0 18h-1l-7 5v-5a9 9 0 0 1 0-18zM11 14h.01M16 14h.01M21 14h.01" />,
  bell: <path d="M8 22V14a8 8 0 0 1 16 0v8l3 3H5zM13 28h6" />,
  folder: <path d="M3 25V7h9l3 4h14v14zM3 15h26" />,
  page: (
    <>
      <rect x="6" y="3" width="20" height="26" rx="3" />
      <path d="M11 10h10M11 16h10M11 22h6" />
    </>
  ),
  text: <path d="M2 26l8-20 8 20M5 19h10M20 26l5-12 5 12M22 22h6" />,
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
