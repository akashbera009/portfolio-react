// What the laptop shows in Education, a terminal, and its lid there. The lid is open while the
// commands bring in the cards, then it closes halfway. It opens again for the pointer, so that
// the commands can be clicked, and closes when nothing happens. CardStack.jsx starts it.
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { TitleBar } from '../../components/Laptop/Window';
import { FINISHED, linesAt } from './opening';
import './screen.css';

const REST = 800; // milliseconds from the last card and its grades until the lid closes
const IDLE = 4000; // and after the last movement of the pointer on the laptop
const LETTERS = 25; // how often letters are added

const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Screen = forwardRef(function Screen(_, handle) {
  const root = useRef(null);
  const typing = useRef(0);
  const lid = useRef({ timer: 0, closesAt: 0 });
  const onPick = useRef(null);
  const [time, setTime] = useState(0); // since it started, up to FINISHED
  const [front, setFront] = useState(0);
  const [isOpen, setOpen] = useState(() => !isStill());

  // Open for at least that long from now
  function stayOpen(duration) {
    const now = performance.now();
    lid.current.closesAt = Math.max(lid.current.closesAt, now + duration);
    clearTimeout(lid.current.timer);
    lid.current.timer = setTimeout(setOpen, lid.current.closesAt - now, false);
    setOpen(true);
  }

  useImperativeHandle(
    handle,
    () => ({
      start() {
        if (isStill()) {
          setTime(FINISHED);
          return;
        }
        const from = performance.now();
        clearInterval(typing.current);
        typing.current = setInterval(() => {
          const now = Math.min(performance.now() - from, FINISHED);
          setTime(now);
          if (now === FINISHED) clearInterval(typing.current);
        }, LETTERS);
        stayOpen(FINISHED + REST);
      },
      /** The card that is in front now, by its place in data/education.js. */
      setFront,
      /** `pick` is called with the card whose command is clicked. */
      listen(pick) {
        onPick.current = pick;
      },
    }),
    []
  );

  // closingLaptop.css says how far it opens
  useLayoutEffect(() => {
    root.current.closest('.closing').dataset.lid = isOpen ? 'open' : 'half';
  }, [isOpen]);

  useEffect(() => {
    const laptop = root.current.closest('.closing');
    const stop = new AbortController();
    let last = '';
    const wake = () => {
      if (laptop.dataset.station === 'education') stayOpen(IDLE);
    };
    laptop.addEventListener(
      'pointermove',
      ({ pointerType, clientX, clientY }) => {
        // Browsers also send this when the lid moves under a pointer that rests
        const place = `${clientX} ${clientY}`;
        if (pointerType === 'touch' || place === last) return;
        last = place;
        wake();
      },
      { signal: stop.signal, passive: true }
    );
    // A tap. Not on touching it: that may be the start of a scroll. It opens after the click
    // has passed, or the same tap would also count for a command under it.
    laptop.addEventListener('click', () => setTimeout(wake), { signal: stop.signal });
    const { current } = lid;
    return () => {
      stop.abort();
      clearTimeout(current.timer);
      clearInterval(typing.current);
    };
  }, []);

  const lines = linesAt(time);
  // Where the cursor is: on the line being typed, later on the card in front
  const active = time < FINISHED ? lines.length - 1 : lines.findIndex(({ card }) => card === front);
  return (
    <div ref={root} className="education-screen">
      <TitleBar title="terminal" />
      <div className="education-commands">
        {lines.map(({ text, tone, card, typed }, i) => (
          // No buttons: the laptop is hidden from screen readers and Tab, the cards have them.
          // Half closed, a tap only opens the lid.
          <p
            key={text}
            className={`tone-${tone} ${i === active ? 'is-active' : ''}`}
            onClick={isOpen && card !== undefined ? () => onPick.current(card) : undefined}
          >
            <b>$</b> <span>{typed}</span>
            {i === active && <i />}
          </p>
        ))}
      </div>
    </div>
  );
});

export default Screen;
