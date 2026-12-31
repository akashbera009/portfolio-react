// Cards on top of each other. They come in from the right once, when the stack is
// first seen: the laptop types a command for each one (opening.js). Clicking one behind
// brings it to the front, and so does clicking its command on the laptop; clicking the front
// one does nothing.
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { track } from '../../analytics/track';
import Grades from './Grades';
import Place from './Place';
import { BETWEEN, CARD, FIRST } from './opening';

const SWAP = 820; // milliseconds

// screen: what the laptop shows, see Screen.jsx
function CardStack({ cards, screen }) {
  const stack = useRef(null);
  const items = useRef([]);
  const swapping = useRef(false);
  const [seen, setSeen] = useState(false);
  const [order, setOrder] = useState(() => cards.map((_, i) => i)); // front to back

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
        screen.current.start();
      },
      { threshold: 0.35 }
    );
    observer.observe(stack.current);
    return () => observer.disconnect();
  }, [screen]);

  function pick(picked) {
    if (swapping.current || order[0] === picked) return;
    const next = [picked, ...order.filter((card) => card !== picked)];
    screen.current.setFront(picked);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOrder(next);
      return;
    }

    const places = () =>
      items.current.map((item) => {
        const { transform, zIndex } = getComputedStyle(item);
        return { transform, zIndex };
      });
    const before = places();
    flushSync(() => setOrder(next));
    const after = places();

    // The picked card and the others move apart until they no longer overlap,
    // change places there, and close again.
    swapping.current = true;
    const height = stack.current.querySelector('.card').offsetHeight;
    const runs = items.current.map((item, i) => {
      const y = height * (i === picked ? -0.5 : 0.37);
      item.animate(
        [
          { zIndex: before[i].zIndex },
          { zIndex: before[i].zIndex, offset: 0.5 },
          { zIndex: after[i].zIndex, offset: 0.5 },
          { zIndex: after[i].zIndex },
        ],
        SWAP
      );
      return item.animate(
        [
          { transform: before[i].transform, easing: 'cubic-bezier(.5, 0, .6, 1)' },
          { transform: `translateY(${y}px) scale(0.78) var(--tilt)`, easing: 'cubic-bezier(.2, .7, .2, 1)' },
          { transform: after[i].transform },
        ],
        SWAP
      );
    });
    runs[0].onfinish = () => {
      swapping.current = false;
    };
  }

  // The commands on the laptop bring a card to the front too
  useEffect(() =>
    screen.current.listen((card) => {
      track('education_card', { item: cards[card].label, place: 'laptop' });
      pick(card);
    })
  );

  return (
    <div
      ref={stack}
      className={`education-stack ${seen ? 'is-seen' : ''}`}
      style={{ '--count': cards.length, '--first': `${FIRST}ms`, '--between': `${BETWEEN}ms`, '--card-in': `${CARD}ms` }}
    >
      <div className="education-glow" aria-hidden="true">
        {cards.map(({ label, tone }, i) => (
          <i key={label} className={`light tone-${tone} ${i === order[0] ? 'is-on' : ''}`} />
        ))}
      </div>
      <ul>
        {cards.map(({ label, years, result, name, place, photo, about, tone, grades, job }, i) => (
          <li
            key={label}
            ref={(item) => {
              items.current[i] = item;
            }}
            className={`card tone-${tone} ${i === order[0] ? 'is-front' : ''}`}
            style={{ '--place': order.indexOf(i), '--from-back': cards.length - 1 - i }}
            // Here and not on the button, which does nothing on the front card
            onClick={() => track('education_card', { item: label, place: 'card' })}
          >
            <div className="card-top">
              <h3>
                {/* Covers the whole card */}
                <button type="button" aria-pressed={i === order[0]} onClick={() => pick(i)}>
                  {label}
                </button>
              </h3>
              <span className="card-result" aria-hidden="true">
                {result}
              </span>
              <span className="card-years">{years}</span>
            </div>
            <div className={`card-body ${grades ? '' : 'is-school'}`}>
              {!grades && (
                <p className="card-marks">
                  {result.replace('%', '')}
                  <small>%</small>
                </p>
              )}
              <Place
                card={label}
                degree={name}
                name={place}
                years={years}
                photo={photo}
                about={about}
                wind={grades ? 1 : -1}
                isFront={i === order[0]}
              />
              {grades && <Grades grades={grades} job={job} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CardStack;
