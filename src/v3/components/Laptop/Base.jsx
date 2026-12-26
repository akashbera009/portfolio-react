// The lower half of the laptop: keyboard, trackpad and the sides with the ports.
import Keyboard from './Keyboard';
import Lights from './Lights';
import Slab from './Slab';

const Base = () => (
  <>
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
  </>
);

export default Base;
