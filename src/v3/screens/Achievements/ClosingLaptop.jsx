// The laptop from the projects, as the visitor last saw it: open, with the last
// project on its screen. Once `run` is set it slides in from the right, turns its
// back and closes. With `skip` it is closed from the start. `children` are on the back
// of the lid. The moves are in
// closingLaptop.css.
import { useEffect, useRef } from 'react';
import Base from '../../components/Laptop/Base';
import Slab from '../../components/Laptop/Slab';
import { screens } from '../../components/Laptop/screens';
import '../../components/Laptop/laptop.css';
import '../../components/Laptop/screens.css';
import { leanToPointer } from './lean';
import './closingLaptop.css';

const LastScreen = screens[screens.length - 1];
const LAST_MOVE = 'laptop-shuts';

function ClosingLaptop({ run, skip, closed, onClosed, children }) {
  const place = useRef(null);
  const shadow = useRef(null);
  const machine = useRef(null);

  useEffect(() => leanToPointer(place.current, [shadow.current, machine.current]), []);

  return (
    <div
      ref={place}
      className={`closing ${run ? 'is-running' : ''} ${skip ? 'is-skipped' : ''} ${closed ? 'is-closed' : ''}`}
      onAnimationEnd={(event) => event.animationName === LAST_MOVE && onClosed()}
    >
      {/* The light goes from the blue of the last topic to the amber of the opening */}
      <div className="closing-glow light-4" />
      <div className="closing-glow is-amber light-0" />
      <div ref={shadow} className="closing-pose" aria-hidden="true">
        <div className="closing-shadow" />
      </div>
      <div ref={machine} className="closing-pose">
        <div className="lid">
          <div className="lid-back">{children}</div>
          <Slab className="lid-slab" />
          <div className="closing-rear" />
          <div className="lid-front" aria-hidden="true">
            <i className="camera" />
            <div className="display">
              <div className="screen is-on">
                <LastScreen />
              </div>
            </div>
          </div>
        </div>
        <div className="closing-base" aria-hidden="true">
          <Base />
          <div className="closing-rear" />
        </div>
      </div>
    </div>
  );
}

export default ClosingLaptop;
