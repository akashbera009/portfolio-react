// A phone on a stand, behind the corner of the laptop. It shows the hobbies one at a time
// and is dark until the envelope leaning on the stand is picked up.
import { useEffect, useState } from 'react';
import { hobbies } from '../../data/hobbies';
import HobbyDrawing from './HobbyDrawing';
import './phoneStand.css';

const SECONDS_EACH = 3.2;

// Thickness, as sheets one millimetre apart
const sheets = (count) => Array.from({ length: count }, (_, i) => i);

function PhoneStand({ lit }) {
  const [shown, setShown] = useState(0);
  const [held, setHeld] = useState(false); // pointed at, or reached with Tab

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!lit || held || still) return;
    const next = () => setShown((now) => (now + 1) % hobbies.length);
    const timer = setInterval(next, SECONDS_EACH * 1000);
    return () => clearInterval(timer);
  }, [lit, held]);

  return (
    <div className={`stand ${lit ? 'is-lit' : ''}`}>
      <div className="stand-ground" />
      {sheets(3).map((i) => (
        <div key={i} className="stand-base" style={{ '--up': i }} />
      ))}
      <div className="stand-riser" />
      <div className="stand-lean">
        <div className="stand-plate" />
        <div className="stand-shelf is-left" />
        <div className="stand-shelf is-right" />
        {sheets(8).map((i) => (
          <div key={i} className="hobby-phone" style={{ '--out': i + 1 }} />
        ))}
        <div className="hobby-phone is-front">
          <ul
            className="hobbies"
            aria-label="After work"
            onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
          >
            {hobbies.map(({ name, art, colour, site, href }, i) => (
              <li key={name} className={i === shown ? 'is-shown' : ''}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${name}, on ${site}`}
                  style={{ background: colour }}
                  onFocus={() => setShown(i)}
                >
                  <span>After work</span>
                  <HobbyDrawing name={art} />
                  <b>{name}</b>
                </a>
              </li>
            ))}
          </ul>
          <div className="hobby-dots">
            {hobbies.map(({ name }, i) => (
              <i key={name} className={i === shown ? 'is-shown' : ''} />
            ))}
          </div>
          <div className="hobby-dark" />
          <div className="hobby-notch" />
        </div>
        {['is-left', 'is-right'].map((side) => (
          <div key={side} className={`stand-hook ${side}`} />
        ))}
      </div>
    </div>
  );
}

export default PhoneStand;
