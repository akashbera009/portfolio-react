// Four folders on a desk. Opening one: its sheet slides out, flies to the front and
// grows into a page with the details. Closing sends the sheet back into the folder.
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { moreWork } from '../../data/moreWork';
import Folder from './Folder';
import Page from './Page';
import './moreWork.css';

// milliseconds
const SLIDE_OUT = 340;
const FLY_IN = 620;
const FLY_BACK = 430;
const SLIDE_IN = 300;
const LIFTED = 'translateY(-62%) rotate(-3deg)';

const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The transform that puts the large paper exactly over the sheet in the folder
function overSheet(paper, sheet) {
  const from = sheet.getBoundingClientRect();
  const to = paper.getBoundingClientRect();
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

function MoreWork() {
  const page = useRef(null);
  const folder = useRef(null); // the button of the open folder
  const moving = useRef(false);
  const [shown, setShown] = useState(null); // project on the page
  const [active, setActive] = useState({ index: -1, state: '' });

  async function open(index, button) {
    if (moving.current || page.current.open) return;
    folder.current = button;
    if (isStill()) {
      flushSync(() => setShown(index));
      page.current.showModal();
      return;
    }

    moving.current = true;
    const sheet = button.querySelector('.is-page');
    const start = getComputedStyle(sheet).transform;
    flushSync(() => {
      setShown(index);
      setActive({ index, state: 'open' });
    });
    const lift = sheet.animate([{ transform: start }, { transform: LIFTED }], {
      duration: SLIDE_OUT,
      easing: 'cubic-bezier(.3, .7, .3, 1)',
      fill: 'forwards',
    });
    await lift.finished;

    const dialog = page.current;
    const paper = dialog.querySelector('.page-paper');
    dialog.classList.add('is-moving');
    dialog.showModal();
    paper.scrollTop = 0;
    const from = overSheet(paper, sheet);
    flushSync(() => setActive({ index, state: 'out' }));
    lift.cancel();
    paper.firstElementChild.animate(
      [{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }],
      FLY_IN
    );
    await paper.animate([{ transform: from }, { transform: 'none' }], {
      duration: FLY_IN,
      easing: 'cubic-bezier(.22, .9, .28, 1)',
    }).finished;
    dialog.classList.remove('is-moving');
    moving.current = false;
  }

  async function close() {
    const dialog = page.current;
    if (moving.current || !dialog.open) return;
    if (isStill()) {
      dialog.close();
      return;
    }

    moving.current = true;
    dialog.classList.add('is-moving', 'is-leaving');
    const paper = dialog.querySelector('.page-paper');
    const sheet = folder.current.querySelector('.is-page');
    const lift = sheet.animate([{ transform: LIFTED }, { transform: 'none' }], {
      duration: SLIDE_IN,
      easing: 'ease-in',
    });
    lift.pause(); // waits, lifted, for the paper to arrive
    const away = { duration: FLY_BACK, easing: 'cubic-bezier(.5, 0, .3, 1)', fill: 'forwards' };
    const fade = paper.firstElementChild.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 200,
      fill: 'forwards',
    });
    const flight = paper.animate(
      [{ transform: 'none' }, { transform: overSheet(paper, sheet) }],
      away
    );
    await flight.finished;
    dialog.close(); // closed() below shows the sheet again
    fade.cancel();
    flight.cancel();
    lift.play();
    await lift.finished;
    moving.current = false;
  }

  // Also runs when the browser closes the dialog by itself, so nothing stays open
  function closed() {
    page.current.classList.remove('is-moving', 'is-leaving');
    setActive({ index: -1, state: '' });
    folder.current?.focus({ preventScroll: true });
  }

  return (
    <section className="more" aria-labelledby="more-title">
      <h2 id="more-title">Things I built on my own time</h2>
      <p className="more-hint">Open a folder to read about it.</p>
      <ul className="more-folders">
        {moreWork.map((project, i) => (
          <li key={project.name}>
            <Folder
              project={project}
              state={active.index === i ? active.state : ''}
              onOpen={(button) => open(i, button)}
            />
          </li>
        ))}
      </ul>
      <Page ref={page} project={moreWork[shown]} onClose={close} onClosed={closed} />
    </section>
  );
}

export default MoreWork;
