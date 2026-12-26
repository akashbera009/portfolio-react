// Cards on top of each other. They come in from the right once, when the stack is
// first seen. Clicking one behind brings it to the front; clicking the front one
// does nothing.
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Grades from './Grades';
import Place from './Place';

const SWAP = 820; // milliseconds

function CardStack({ cards }) {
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
      },
      { threshold: 0.35 }
    );
    observer.observe(stack.current);
    return () => observer.disconnect();
  }, []);

  function pick(picked) {
    if (swapping.current || order[0] === picked) return;
    const next = [picked, ...order.filter((card) => card !== picked)];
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

  return (
    <div
      ref={stack}
      className={`education-stack ${seen ? 'is-seen' : ''}`}
      style={{ '--count': cards.length }}
    >
      <div className="education-glow" aria-hidden="true">
        {cards.map(({ label, light }, i) => (
          <i key={label} className={`light light-${light} ${i === order[0] ? 'is-on' : ''}`} />
        ))}
      </div>
      <ul>
        {cards.map(({ label, years, result, name, place, photo, about, light, grades, job }, i) => (
          <li
            key={label}
            ref={(item) => {
              items.current[i] = item;
            }}
            className={`card light-${light} ${i === order[0] ? 'is-front' : ''}`}
            style={{ '--place': order.indexOf(i), '--from-back': cards.length - 1 - i }}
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
