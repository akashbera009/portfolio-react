import { moreWork } from '../../data/moreWork';
import './moreWork.css';

function MoreWork() {
  return (
    <section className="more" aria-labelledby="more-title">
      <h2 id="more-title">Things I built on my own time</h2>
      <ul>
        {moreWork.map(({ name, text, href }) => (
          <li key={name}>
            <h3>
              <a href={href} target="_blank" rel="noreferrer">
                {name}
              </a>
            </h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MoreWork;
