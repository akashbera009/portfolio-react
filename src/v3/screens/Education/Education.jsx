import { education, educationText } from '../../data/education';
import CardStack from './CardStack';
import './education.css';

function Education() {
  return (
    <section className="education" aria-labelledby="education-title">
      <div className="education-intro">
        <h2 id="education-title">Where I studied</h2>
        <p>{educationText}</p>
      </div>
      <CardStack cards={education} />
    </section>
  );
}

export default Education;
