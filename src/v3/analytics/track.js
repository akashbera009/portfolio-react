// Counts what visitors do, in the Analytics of the Firebase project. See ../ANALYTICS.md.
//
// It uses Google's tag directly and not the firebase package. That one first asks a server for
// the measurement ID, and when the answer comes without it, the whole visit is lost.
//
// Never pass anything a visitor typed: only which blank, button or project it was.
import { LIVE_ADDRESSES, measurementId } from './config';
import { EVENTS } from './events';

const { DEV, VITE_ANALYTICS } = import.meta.env;
const OWNER = 'analytics-owner'; // in the browser's storage: do not count this one

// Analytics cookies need consent in Europe and there is no banner, so nothing is loaded there
const EUROPE =
  /^(Europe\/|Arctic\/|Atlantic\/(Azores|Canary|Faroe|Faeroe|Madeira|Reykjavik)|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta)/;
const isInEurope = () =>
  EUROPE.test(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '');

// Opening the page with ?me stops counting this browser, ?me=off counts it again
function isOwner() {
  const me = new URLSearchParams(window.location.search).get('me');
  try {
    if (me === 'off') localStorage.removeItem(OWNER);
    else if (me !== null) localStorage.setItem(OWNER, 'yes');
    return localStorage.getItem(OWNER) !== null;
  } catch {
    return me !== null && me !== 'off'; // storage is blocked
  }
}

const isCounted = () =>
  VITE_ANALYTICS === 'on' &&
  (DEV || LIVE_ADDRESSES.includes(window.location.hostname)) &&
  !isOwner() &&
  !isInEurope();

let started = false;
let counting = false;

// Google's tag reads this list, also what was added before it was loaded. It wants the
// `arguments` object itself, not an array.
function gtag() {
  window.dataLayer.push(arguments);
}

export function track(event, details = {}) {
  if (DEV) {
    if (!(event in EVENTS)) console.warn(`[analytics] "${event}" is not in events.js`);
    console.debug('[analytics]', event, JSON.stringify(details));
  }
  if (counting) gtag('event', event, details);
}

// If it is blocked, the page works the same without it
function loadTag() {
  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.async = true;
  document.head.append(script);
}

/** Loads Google's tag once the page itself is ready. */
export function startAnalytics() {
  if (started) return;
  started = true;
  if (!isCounted()) return;
  counting = true;
  window.dataLayer = window.dataLayer ?? [];
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false, // no ad tracking
    allow_ad_personalization_signals: false,
    // Shows local tests in DebugView. Even `false` would turn it on, so it is left out.
    ...(DEV && { debug_mode: true }),
  });
  const whenIdle = window.requestIdleCallback ?? ((call) => setTimeout(call, 500));
  const load = () => whenIdle(loadTag, { timeout: 3000 });
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
}
