// The laptop comes over from Education, turns around and closes, with one sticker per
// achievement on its lid. Choosing a sticker shows its details and keeps them until another
// is chosen. On further scrolling the laptop goes to `spot`, its place on the table in
// Contact (travel.js).
import { useEffect, useRef, useState } from 'react';
import { track } from '../../analytics/track';
import { achievements } from '../../data/achievements';
import ClosingLaptop from './ClosingLaptop';
import Sticker from './Sticker';
import { followStations } from './stations';
import { travel } from './travel';
import './achievements.css';

const REST = 90; // milliseconds the pointer rests on a sticker before it is chosen
const LOOKING = 1000; // and before it counts as looked at

// showcase, educationSpot: where the laptop comes from, see stations.js
// screen: what it shows in Education
function Achievements({ spot, onPlaced, showcase, educationSpot, screen }) {
  const place = useRef(null);
  const mover = useRef(null);
  const laptop = useRef(null);
  const trip = useRef(null);
  const stations = useRef(null);
  const resting = useRef(0);
  const looking = useRef(0);
  const looked = useRef(new Set());
  const [closed, setClosed] = useState(false);
  const [picked, setPicked] = useState(null); // nothing is peeled until the lid is closed
  const { name, result, about, link } = achievements[picked ?? 0];

  function leave() {
    clearTimeout(resting.current);
    clearTimeout(looking.current);
  }
  function count(i) {
    if (looked.current.has(i)) return;
    looked.current.add(i);
    track('sticker_view', { item: achievements[i].name });
  }
  function pick(i) {
    leave();
    setPicked(i);
    count(i);
  }
  // Passing over a sticker on the way to another one changes nothing
  function point(i) {
    leave();
    resting.current = setTimeout(setPicked, REST, i);
    looking.current = setTimeout(count, LOOKING, i);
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

  useEffect(() => leave, []);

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
                  onLeave={leave}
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
