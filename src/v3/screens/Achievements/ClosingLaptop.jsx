// The laptop with the stickers. It takes over from the one of the projects behind the
// folders, with an empty Finder window on its screen, stands half closed in Education, and
// turns its back and closes in Achievements. stations.js says where it is, closingLaptop.css
// how it stands there. `screen` is what it shows in Education, `children` are on the back of
// the lid.
import { forwardRef, useEffect, useRef } from 'react';
import Base from '../../components/Laptop/Base';
import Slab from '../../components/Laptop/Slab';
import { screens } from '../../components/Laptop/screens';
import '../../components/Laptop/laptop.css';
import '../../components/Laptop/screens.css';
import Screen from '../Education/Screen';
import { leanToPointer } from './lean';
import './closingLaptop.css';

const LastScreen = screens[screens.length - 1];

const ClosingLaptop = forwardRef(function ClosingLaptop({ closed, screen, children }, place) {
  const shadow = useRef(null);
  const machine = useRef(null);

  useEffect(() => leanToPointer(place.current, [shadow.current, machine.current]), [place]);

  return (
    <div ref={place} className={`closing ${closed ? 'is-closed' : ''}`}>
      <div className="closing-glow light-0" />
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
                <Screen ref={screen} />
              </div>
            </div>
            <div className="glass">
              <div className="glare" />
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
});

export default ClosingLaptop;
