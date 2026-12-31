// Four Mac folders. They come out of the laptop (Showcase/folders.js). Opening one: its small window slides out, flies to the front and
// grows into a window with the details. Closing sends it back into the folder.
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { track } from '../../analytics/track';
import { moreWork } from '../../data/moreWork';
import Folder from './Folder';
import Page from './Page';
import './moreWork.css';

// milliseconds
const SLIDE_OUT = 340;
const FLY_IN = 620;
const FLY_BACK = 430;
const SLIDE_IN = 300;
const LIFTED = 'translateY(-62%)';

const isStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The transform that puts the large window exactly over the small one in the folder
function overSmall(large, small) {
  const from = small.getBoundingClientRect();
  const to = large.getBoundingClientRect();
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

// onReach: called when a folder gets the focus, for example with Tab
function MoreWork({ onReach }) {
  const page = useRef(null);
  const folder = useRef(null); // the button of the open folder
  const moving = useRef(false);
  const [shown, setShown] = useState(null); // project on the page
  const [active, setActive] = useState({ index: -1, state: '' });

  async function open(index, button) {
    if (moving.current || page.current.open) return;
    track('folder_open', { item: moreWork[index].name });
    folder.current = button;
    if (isStill()) {
      flushSync(() => setShown(index));
      page.current.showModal();
      return;
    }

    moving.current = true;
    const small = button.querySelector('.folder-window');
    const start = getComputedStyle(small).transform;
    flushSync(() => {
      setShown(index);
      setActive({ index, state: 'open' });
    });
    const lift = small.animate([{ transform: start }, { transform: LIFTED }], {
      duration: SLIDE_OUT,
      easing: 'cubic-bezier(.3, .7, .3, 1)',
      fill: 'forwards',
    });
    await lift.finished;

    const dialog = page.current;
    const large = dialog.querySelector('.page-window');
    const content = dialog.querySelector('.page-content');
    dialog.showModal();
    content.scrollTop = 0;
    const from = overSmall(large, small);
    flushSync(() => setActive({ index, state: 'out' }));
    lift.cancel();
    content.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], FLY_IN);
    await large.animate([{ transform: from }, { transform: 'none' }], {
      duration: FLY_IN,
      easing: 'cubic-bezier(.22, .9, .28, 1)',
    }).finished;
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
    dialog.classList.add('is-leaving');
    const large = dialog.querySelector('.page-window');
    const small = folder.current.querySelector('.folder-window');
    const lift = small.animate([{ transform: LIFTED }, { transform: 'none' }], {
      duration: SLIDE_IN,
      easing: 'ease-in',
    });
    lift.pause(); // waits, lifted, for the large one to arrive
    const away = {
      duration: FLY_BACK,
      easing: 'cubic-bezier(.5, 0, .3, 1)',
      fill: 'forwards',
    };
    const fade = dialog.querySelector('.page-content').animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 200,
      fill: 'forwards',
    });
    const flight = large.animate(
      [{ transform: 'none' }, { transform: overSmall(large, small) }],
      away
    );
    await flight.finished;
    dialog.close(); // closed() below shows the small window again
    fade.cancel();
    flight.cancel();
    lift.play();
    await lift.finished;
    moving.current = false;
  }

  // Also runs when the browser closes the dialog by itself, so nothing stays open
  function closed() {
    page.current.classList.remove('is-leaving');
    setActive({ index: -1, state: '' });
    folder.current?.focus({ preventScroll: true });
  }

  return (
    <section className="more" aria-labelledby="more-title">
      <h2 id="more-title">Things I built on my own time</h2>
      <p className="more-hint">Open a folder to read about it.</p>
      <ul className="more-folders" onFocus={onReach}>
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
