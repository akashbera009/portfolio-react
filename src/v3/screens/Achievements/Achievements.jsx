// The laptop comes back, turns around and closes, with one sticker per achievement
// on its lid. That plays once, when the section is first seen. Choosing a sticker
// shows its details and keeps them until another is chosen.
import { useEffect, useRef, useState } from 'react';
import { achievements } from '../../data/achievements';
import ClosingLaptop from './ClosingLaptop';
import Sticker from './Sticker';
import './achievements.css';

const REST = 90; // milliseconds the pointer rests on a sticker before it is chosen

function Achievements() {
  const place = useRef(null);
  const resting = useRef(0);
  const [seen, setSeen] = useState(false);
  const [closed, setClosed] = useState(false);
  const [picked, setPicked] = useState(null); // nothing is peeled until the lid is closed
  const { name, result, about, link } = achievements[picked ?? 0];

  function pick(i) {
    clearTimeout(resting.current);
    setPicked(i);
  }
  // Passing over a sticker on the way to another one changes nothing
  function point(i) {
    clearTimeout(resting.current);
    resting.current = setTimeout(setPicked, REST, i);
  }

  function finish() {
    setClosed(true);
    setPicked((now) => now ?? 0);
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    observer.observe(place.current);
    return () => {
      observer.disconnect();
      clearTimeout(resting.current);
    };
  }, []);

  return (
    <section className="achievements" aria-labelledby="achievements-title">
      <h2 id="achievements-title">What I picked up along the way</h2>
      <div ref={place} className="achievements-laptop">
        <ClosingLaptop run={seen} closed={closed} onClosed={finish}>
          <div className={`stickers ${closed ? 'is-ready' : ''}`}>
            <span className="lid-initials" aria-hidden="true">
              AB
            </span>
            {achievements.map((item, i) => (
              <Sticker
                key={item.name}
                item={item}
                picked={picked === i}
                onPick={() => pick(i)}
                onPoint={() => point(i)}
                onLeave={() => clearTimeout(resting.current)}
              />
            ))}
          </div>
        </ClosingLaptop>
      </div>
      {/* After the lid, so Tab goes from a chosen sticker to its link */}
      <div className="achievement" aria-live="polite">
        <h3>{name}</h3>
        <p className="achievement-result">{result}</p>
        <p>{about}</p>
        {link && (
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        )}
      </div>
    </section>
  );
}

export default Achievements;
