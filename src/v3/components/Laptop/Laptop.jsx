// Decorative laptop. The scroll engine (screens/Showcase/engine.js) moves it and
// decides which screen is on.
import Boot from './Boot';
import Phone from './Phone';
import { screens } from './screens';
import './laptop.css';
import './screens.css';

export const Lights = () => (
  <>
    {Array.from({ length: 5 }, (_, i) => (
      <i key={i} className={`light light-${i}`} />
    ))}
  </>
);

const Laptop = () => (
  <div className="laptop" data-el="laptop" aria-hidden="true">
    <div className="lid" data-el="lid">
      <div className="lid-back">AB</div>
      <div className="lid-front">
        <div className="display">
          {screens.map((Screen, i) => (
            <div key={i} className="screen">
              <Screen />
            </div>
          ))}
          <Boot />
        </div>
      </div>
      <Phone />
    </div>
    <div className="base">
      <div className="keys">
        {Array.from({ length: 70 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="trackpad" />
    </div>
    <div className="base-edge" />
    <div className="desk" data-el="desk">
      <Lights />
    </div>
  </div>
);

export default Laptop;
