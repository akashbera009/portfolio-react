// What was studied and where. Pointing at it, or tapping it, blows the name of the
// place into fragments that build a small card with a photo and a few details.
import { Fragment, useEffect, useId, useRef, useState } from 'react';
import { track } from '../../analytics/track';
import { createFragments } from './fragments';
import './place.css';

const STAY = 250; // milliseconds the card waits after the pointer has left
const READING = 1000; // and it has to be open that long to count as looked at

// One element per word, so that fragments.js can find where each one is
const words = (text) =>
  text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span>{word}</span>
    </Fragment>
  ));

// `card` is the name of the card it is on. `wind` is the way the fragments are blown: 1 to the right, -1 to the left
function Place({ card, degree, name, years, photo, about, wind, isFront }) {
  const root = useRef(null);
  const fragments = useRef(null);
  const leaving = useRef(0);
  const counted = useRef(false);
  const [open, setOpen] = useState(false);
  const id = useId();
  const isOpen = open && isFront;

  useEffect(() => {
    fragments.current = createFragments(root.current, wind);
    return () => fragments.current.destroy();
  }, [wind]);

  useEffect(() => {
    fragments.current.play(isOpen);
    if (!isOpen) return undefined;
    const onPointerDown = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, wind]);

  useEffect(() => {
    if (!isOpen || counted.current) return undefined;
    const reading = setTimeout(() => {
      counted.current = true;
      track('education_details', { item: card });
    }, READING);
    return () => clearTimeout(reading);
  }, [isOpen, card]);

  // It does not open again by itself when its card comes back to the front
  useEffect(() => {
    if (!isFront) setOpen(false);
  }, [isFront]);

  useEffect(() => () => clearTimeout(leaving.current), []);

  const isTouch = (event) => event.pointerType === 'touch';

  return (
    <div
      ref={root}
      className={`place ${isOpen ? 'is-open' : ''}`}
      style={{ '--erode': wind > 0 ? 'to left' : 'to right' }}
      onPointerEnter={() => clearTimeout(leaving.current)}
      onPointerLeave={(event) => {
        if (!isTouch(event)) leaving.current = setTimeout(() => setOpen(false), STAY);
      }}
      onBlur={() => setOpen(false)}
    >
      <button
        type="button"
        className="place-text"
        aria-expanded={isOpen}
        aria-controls={id}
        tabIndex={isFront ? 0 : -1}
        onPointerEnter={(event) => {
          if (!isTouch(event)) setOpen(true);
        }}
        onClick={(event) => {
          // With a mouse it is open already, from pointing at it
          const byMouse = event.detail > 0 && event.nativeEvent.pointerType === 'mouse';
          setOpen(byMouse || !open);
        }}
      >
        <span className="place-degree">{degree}</span>
        <span className="place-name">{words(name)}</span>
      </button>
      <div id={id} className="place-card">
        <img src={photo} alt="" />
        <div>
          <p className="place-title">{words(name)}</p>
          <p className="place-about">{words(about)}</p>
          <p className="place-years">{words(years)}</p>
        </div>
      </div>
      <canvas aria-hidden="true" />
    </div>
  );
}

export default Place;
