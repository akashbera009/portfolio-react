// The opening, the four topics and the own projects, told on one laptop that stays on
// screen while the page scrolls. engine.js does the moving.
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { stepChanged } from '../../analytics/followSections';
import { track } from '../../analytics/track';
import Icon from '../../components/Icon/Icon';
import Laptop from '../../components/Laptop/Laptop';
import Lights from '../../components/Laptop/Lights';
import { profile } from '../../data/profile';
import { profiles } from '../../data/profiles';
import { topics } from '../../data/topics';
import { FULL, OWN, PER_TOPIC, buildMap, topicOf } from '../../lib/timeline';
import MoreWork from '../MoreWork/MoreWork';
import { createShowcase } from './engine';
import './showcase.css';

const TRACK_STYLE = { height: buildMap(FULL).height };

const Showcase = forwardRef(function Showcase({ onContact }, ref) {
  const trackElement = useRef(null);
  const engine = useRef(null);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    engine.current = createShowcase(trackElement.current, {
      onStep(next) {
        setStep(next);
        stepChanged(next);
      },
    });
    return () => engine.current.destroy();
  }, []);

  // The laptop goes on to the next sections from here, see Achievements/stations.js
  useImperativeHandle(ref, () => () => engine.current, []);

  const goTo = (next) => engine.current.goTo(next);
  const goToTop = () => engine.current.goToTop();
  // For the buttons: `item` is the name under which the click is counted
  const clickTo = (next, item) => {
    track('nav_click', { item });
    goTo(next);
  };
  const clickToTop = (item) => {
    track('nav_click', { item });
    goToTop();
  };
  const clickContact = () => {
    track('contact_from_header');
    onContact();
  };

  return (
    <div className="track" ref={trackElement} style={TRACK_STYLE}>
      <div className="stage" data-el="stage">
        <nav className="topics-nav" aria-label="Topics">
          <button
            className="nav-name"
            onClick={() => clickToTop('name')}
            aria-label={`${profile.name}, back to top`}
          >
            {profile.name}
          </button>
          {topics.map(({ id, nav }, i) => (
            <button
              key={id}
              onClick={() => clickTo(i * PER_TOPIC, id)}
              aria-current={topicOf(step) === i}
            >
              <Icon name={id} />
              {nav}
            </button>
          ))}
          <button onClick={clickContact}>
            <Icon name="contact" />
            Contact
          </button>
        </nav>

        <header className="hello">
          <h1>{profile.name}</h1>
          <p className="hello-role">{profile.role}</p>
          <p>{profile.intro}</p>
          <div className="hello-actions">
            <button className="button-main" onClick={() => clickTo(0, 'see my work')}>
              See my work
            </button>
            <a
              className="button-line"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => track('resume_open', { place: 'opening' })}
            >
              Resume
            </a>
          </div>
          <div className="hello-links">
            {profiles.map(({ id, label, href, proof }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                data-profile
                onClick={() => track('profile_open', { item: id, place: 'opening' })}
              >
                {label}
                <span className="visually-hidden">: {proof}</span>
              </a>
            ))}
          </div>
        </header>

        <div className="glow" data-el="glow" aria-hidden="true">
          <div className="glow-breath">
            <Lights />
          </div>
        </div>
        <Laptop />

        {topics.map(({ id, title, text, projects }, i) => (
          <div key={id} className={`topic-text topic-${i}`}>
            <div className="topic-title">
              <Icon name={id} />
              <h2>{title}</h2>
            </div>
            <p>{text}</p>
            <div className="topic-projects">
              {projects.map(({ name }, j) => (
                <button
                  key={name}
                  onClick={() => clickTo(i * PER_TOPIC + j, `${id}: ${name}`)}
                  aria-current={step === i * PER_TOPIC + j}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        ))}

        {topics.flatMap(({ id, projects }, i) =>
          projects.map(({ name, text, stack }) => (
            <div key={`${id}-${name}`} className={`project-text topic-${i}`} aria-hidden="true">
              <h3>{name}</h3>
              <p>{text}</p>
              <p className="project-stack">{stack}</p>
            </div>
          ))
        )}

        <div className="products">
          <p>Products I have worked on</p>
          <ul>
            {profile.products.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
        <p className="stage-note" data-el="note">
          Screens redrawn for this page, with sample data.
        </p>
        {/* Shown by engine.js when someone stays on the first project. */}
        <button className="scroll-hint" onClick={() => clickTo(1, 'scroll hint')}>
          <span className="hint-mouse">
            <Icon name="mouse" />
            Scroll to see the next project
          </span>
          <span className="hint-touch">
            <Icon name="up" />
            Swipe up to see the next project
          </span>
        </button>

        {/* The stage shows one project at a time; this is the whole list for screen readers. */}
        <div className="visually-hidden">
          {topics.map(({ id, title, projects }) => (
            <section key={id} aria-label={title}>
              {projects.map(({ name, text, stack }) => (
                <div key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <p>{stack}</p>
                </div>
              ))}
            </section>
          ))}
        </div>

        <div className="veil" data-el="veil" />
        {/* A folder that gets the focus before it is out: go there */}
        <MoreWork onReach={() => step !== OWN && goTo(OWN)} />
      </div>
      <button className="top-button" data-el="top" onClick={() => clickToTop('top button')}>
        <Icon name="up" />
        Top
      </button>
    </div>
  );
});

export default Showcase;
