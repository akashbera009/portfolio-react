// Decorative laptop. The scroll engine (screens/Showcase/engine.js) moves it and
// decides which screen is on.
import Boot from './Boot';
import Keyboard from './Keyboard';
import Phone from './Phone';
import Slab from './Slab';
import { screens } from './screens';
import Profiles, { Previews } from './screens/profiles';
import './laptop.css';
import './screens.css';

export const Lights = () => (
  <>
    {Array.from({ length: 5 }, (_, i) => (
      <i key={i} className={`light light-${i}`} />
    ))}
  </>
);

const Machine = () => (
  <div className="laptop" data-el="laptop" aria-hidden="true">
    <div className="lid" data-el="lid">
      <div className="lid-back">AB</div>
      <Slab className="lid-slab" />
      <div className="lid-front">
        <i className="camera" />
        <div className="display">
          {screens.map((Screen, i) => (
            <div key={i} className="screen">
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
    <div className="base">
      {/* Light on the metal: the topic's colour, the screen, and a highlight
          that slides as the laptop turns. */}
      <div className="base-tint" data-el="base-tint">
        <Lights />
      </div>
      <div className="screen-light" />
      <div className="sheen" data-el="sheen" />
      <div className="hinge" />
      <div className="speaker" />
      <Keyboard />
      <div className="speaker" />
      <div className="trackpad" />
      <div className="lid-shadow" data-el="lid-shadow" />
    </div>
    <Slab
      className="base-slab"
      left={
        <>
          <i className="port-power" />
          <i className="port-usb" />
          <i className="port-usb" />
          <i className="port-audio" />
        </>
      }
      right={
        <>
          <i className="port-card" />
          <i className="port-usb" />
          <i className="port-hdmi" />
        </>
      }
    />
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
