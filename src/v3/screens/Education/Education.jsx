import { education, educationText } from '../../data/education';
import CardStack from './CardStack';
import './education.css';

// laptopSpot: where the half-closed laptop stands, see Achievements/stations.js
function Education({ laptopSpot }) {
  return (
    <section className="education" aria-labelledby="education-title">
      <div className="education-intro">
        <h2 id="education-title">Where I studied</h2>
        <p>{educationText}</p>
        <div ref={laptopSpot} className="education-laptop" aria-hidden="true" />
      </div>
      <CardStack cards={education} />
    </section>
  );
}

export default Education;
