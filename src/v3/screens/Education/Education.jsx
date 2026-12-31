import { useEffect, useRef } from 'react';
import { education, educationText } from '../../data/education';
import { neverRestBetween } from '../../lib/glide';
import CardStack from './CardStack';
import './education.css';

// laptopSpot: where the half-closed laptop stands, see Achievements/stations.js
// screen: what that laptop shows, see Screen.jsx
function Education({ laptopSpot, screen }) {
  const section = useRef(null);

  // To Achievements. On low windows and phones the whole of Education can be read first.
  useEffect(
    () =>
      neverRestBetween(() => {
        const { top, bottom } = section.current.getBoundingClientRect();
        const start = Math.max(top, bottom - window.innerHeight);
        return { start: start + window.scrollY, end: bottom + window.scrollY };
      }),
    []
  );

  return (
    <section ref={section} className="education" aria-labelledby="education-title">
      <div className="education-intro">
        <h2 id="education-title">Where I studied</h2>
        <p>{educationText}</p>
        <div ref={laptopSpot} className="education-laptop" aria-hidden="true" />
      </div>
      <CardStack cards={education} screen={screen} />
    </section>
  );
}

export default Education;
