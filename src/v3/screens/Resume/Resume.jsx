// The resume, at /resume: a sheet of paper on the dark page, with the PDF to download.
// It is real text and not the PDF itself, so it can be read on a phone without zooming.
// Phones choose between the whole page, scaled to fit, and large text that wraps.
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon/Icon';
import { startAnalytics, track } from '../../analytics/track';
import { resume, resumePdf } from '../../data/resume';
import '../../v3Root.css';
import './resume.css';

const MODES = [
  { id: 'page', label: 'Original layout', icon: 'page' },
  { id: 'read', label: 'Larger text', icon: 'text' },
];

const BAR = 68; // height of the bar at the top

function Part({ title, children }) {
  return (
    <section className="resume-part">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Resume() {
  const [mode, setMode] = useState('page'); // only phones look different, see resume.css
  const sheet = useRef(null);
  useEffect(startAnalytics, []);
  useEffect(() => {
    const before = document.title;
    document.title = `${resume.name} – Resume`;
    return () => {
      document.title = before;
    };
  }, []);

  const choose = (id) => {
    if (id === mode) return;
    // The other mode has another height: keep the part being read under the bar
    const part =
      window.scrollY > 0 &&
      [...sheet.current.children].find((el) => el.getBoundingClientRect().bottom > BAR);
    const before = part && part.getBoundingClientRect();
    flushSync(() => setMode(id));
    if (part) {
      const after = part.getBoundingClientRect();
      const read = Math.max(0, (BAR - before.top) / before.height);
      window.scrollBy({ top: after.top + read * after.height - BAR, behavior: 'instant' });
    }
    track('resume_mode', { item: id });
  };

  const { experience } = resume;
  return (
    <div className="v3 resume-page" data-mode={mode}>
      <header className="resume-bar">
        <Link to="/v3">
          {resume.name}
          <span className="visually-hidden">, to the portfolio</span>
        </Link>
        <a
          className="resume-download"
          href={resumePdf}
          download="Akash-Bera-Resume.pdf"
          onClick={() => track('resume_download')}
        >
          Download PDF
        </a>
      </header>

      <main className="resume-sheet" ref={sheet}>
        <header className="resume-head">
          <h1>{resume.name}</h1>
          <ul>
            <li>
              <a
                href={`mailto:${resume.email}`}
                onClick={() => track('email_click', { place: 'resume' })}
              >
                {resume.email}
              </a>
            </li>
            <li>
              <a href={`tel:${resume.phone.replaceAll(' ', '')}`}>{resume.phone}</a>
            </li>
            <li>{resume.place}</li>
          </ul>
          <ul>
            {resume.links.map(({ id, label, text, href }) => (
              <li key={id}>
                {label}:{' '}
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track('profile_open', { item: id, place: 'resume' })}
                >
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <Part title="Professional Summary">
          <p>{resume.summary}</p>
        </Part>

        <Part title="Skills">
          {resume.skills.map(({ label, text }) => (
            <p key={label}>
              <strong>{label}:</strong> {text}
            </p>
          ))}
        </Part>

        <Part title="Professional Experience">
          <div className="resume-row">
            <h3>
              {experience.company} <em>– {experience.role}</em>
            </h3>
            <span>{experience.dates}</span>
          </div>
          <p>
            <strong>{experience.label}:</strong> {experience.text}
          </p>
        </Part>

        <Part title="Projects">
          {resume.projects.map(({ name, dates, text }) => (
            <article key={name}>
              <div className="resume-row">
                <h3>{name}</h3>
                <span>{dates}</span>
              </div>
              <p>{text}</p>
            </article>
          ))}
        </Part>

        <Part title="Educational Background">
          {resume.education.map(({ name, place, years, result }) => (
            <div className="resume-row" key={name}>
              <p>
                <strong>{name}</strong> {place} <span className="resume-years">— {years}</span>
              </p>
              <span>{result}</span>
            </div>
          ))}
        </Part>

        <Part title="Achievements & Certifications">
          {resume.achievements.map(({ label, items }) => (
            <div key={label}>
              <h3>{label}</h3>
              <ul className="resume-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Part>
      </main>

      <div className="resume-modes" role="group" aria-label="How to show the resume">
        {MODES.map(({ id, label, icon }) => (
          <button key={id} aria-pressed={mode === id} onClick={() => choose(id)}>
            <Icon name={icon} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Resume;
