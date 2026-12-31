// Decorative laptop. The scroll engine (screens/Showcase/engine.js) moves it and
// decides which screen is on.
import Base from './Base';
import Boot from './Boot';
import Lights from './Lights';
import Phone from './Phone';
import Slab from './Slab';
import { screens } from './screens';
import Profiles, { Previews } from './screens/profiles';
import './laptop.css';
import './screens.css';

const Machine = () => (
  <div className="laptop" data-el="laptop" aria-hidden="true">
    <div className="lid" data-el="lid">
      <div className="lid-back">AB</div>
      <Slab className="lid-slab" />
      <div className="lid-front">
        <i className="camera" />
        <div className="display">
          {screens.map((Screen, i) => (
            <div key={i} className="screen deck-item">
              <Screen />
            </div>
          ))}
          <Profiles />
          <Boot />
        </div>
        <div className="glass">
          <div className="glare" data-el="glare" />
        </div>
      </div>
      <Phone />
    </div>
    <Base />
  </div>
);

// The desk moves with the laptop but is a layer of its own behind it. Inside the
// same 3D space, browsers sometimes draw parts of it over the keyboard.
const Laptop = () => (
  <>
    <div className="floor" data-el="floor" aria-hidden="true">
      <div className="desk" data-el="desk">
        <Lights />
      </div>
    </div>
    <Previews />
    <Machine />
  </>
);

export default Laptop;
