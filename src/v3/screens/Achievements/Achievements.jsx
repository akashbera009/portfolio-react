// The laptop comes over from Education, turns around and closes, with one sticker per
// achievement on its lid. Choosing a sticker shows its details and keeps them until another
// is chosen. On further scrolling the laptop goes to `spot`, its place on the table in
// Contact (travel.js).
import { useEffect, useRef, useState } from 'react';
import { achievements } from '../../data/achievements';
import ClosingLaptop from './ClosingLaptop';
import Sticker from './Sticker';
import { followStations } from './stations';
import { travel } from './travel';
import './achievements.css';

const REST = 90; // milliseconds the pointer rests on a sticker before it is chosen

// showcase, educationSpot: where the laptop comes from, see stations.js
// screen: what it shows in Education
function Achievements({ spot, onPlaced, showcase, educationSpot, screen }) {
  const place = useRef(null);
  const mover = useRef(null);
  const laptop = useRef(null);
  const trip = useRef(null);
  const stations = useRef(null);
  const resting = useRef(0);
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

  // A sticker that gets the focus while the laptop is somewhere else: to where its details are
  function comeBack() {
    if (trip.current.isAway() || !stations.current.isAt('achievements'))
      place.current.closest('section').scrollIntoView();
  }

  useEffect(() => {
    // Not a layout effect: Contact comes later on the page and has no `spot` yet then
    trip.current = travel({
      stage: place.current,
      mover: mover.current,
      spot: spot.current,
      onPlaced,
      onAway: () => stations.current?.finishNow(),
    });
    stations.current = followStations({
      place: place.current,
      mover: mover.current,
      laptop: laptop.current,
      spot: educationSpot.current,
      showcase: showcase.current(),
      onArrived(station) {
        setClosed(station === 'achievements');
        if (station === 'achievements') setPicked((now) => now ?? 0);
      },
      onLeave: () => setClosed(false),
    });
    return () => {
      trip.current.stop();
      stations.current.stop();
      stations.current = null;
    };
  }, [spot, onPlaced, showcase, educationSpot]);

  useEffect(() => () => clearTimeout(resting.current), []);

  return (
    <section className="achievements" aria-labelledby="achievements-title">
      <h2 id="achievements-title">What I picked up along the way</h2>
      <div ref={place} className="achievements-laptop">
        <div ref={mover} className="laptop-mover" onFocus={comeBack}>
          <ClosingLaptop ref={laptop} closed={closed} screen={screen}>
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
