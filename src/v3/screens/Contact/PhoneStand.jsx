// A phone on a stand, behind the corner of the laptop. It shows the hobbies one at a time
// and is dark until the envelope leaning on the stand is picked up. Then it is at full
// brightness: its light has the colour of the hobby (the `color` of the stand).
import { useEffect, useState } from 'react';
import { track } from '../../analytics/track';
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
    <div className={`stand ${lit ? 'is-lit' : ''}`} style={{ color: hobbies[shown].colour }}>
      <div className="stand-ground" />
      {sheets(3).map((i) => (
        <div key={i} className="stand-base" style={{ '--up': i }} />
      ))}
      <div className="phone-light is-on-foot" />
      <div className="stand-riser" />
      <div className="stand-lean">
        <div className="stand-plate" />
        <div className="stand-shelf is-left" />
        <div className="stand-shelf is-right" />
        {sheets(8).map((i) => (
          <div key={i} className="hobby-phone" style={{ '--out': i + 1 }} />
        ))}
        <div
          className="hobby-phone is-front"
          onClick={() => track('hobby_click', { item: hobbies[shown].name })}
        >
          <div className="phone-light is-around" />
          <ul
            className="hobbies"
            aria-label="After work"
            onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
          >
            {hobbies.map(({ name, art, colour, site, href }, i) => {
              const Hobby = href ? 'a' : 'div';
              const link = href && {
                href,
                target: '_blank',
                rel: 'noreferrer',
                'aria-label': `${name}, on ${site}`,
                onFocus: () => setShown(i),
              };
              return (
                <li key={name} className={i === shown ? 'is-shown' : ''}>
                  <Hobby className="hobby" style={{ backgroundColor: colour }} {...link}>
                    <span>After work</span>
                    <HobbyDrawing name={art} />
                    <b>{name}</b>
                  </Hobby>
                </li>
              );
            })}
          </ul>
          <div className="hobby-dots">
            {hobbies.map(({ name }, i) => (
              <i key={name} className={i === shown ? 'is-shown' : ''} />
            ))}
          </div>
          <div className="phone-light is-on-frame" />
          <div className="hobby-dark" />
          <div className="hobby-notch" />
        </div>
        {['is-left', 'is-right'].map((side) => (
          <div key={side} className={`stand-hook ${side}`}>
            <div className="phone-light is-on-hook" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PhoneStand;
