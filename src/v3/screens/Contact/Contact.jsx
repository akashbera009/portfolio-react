// A table: the closed laptop comes to rest on it (screens/Achievements/travel.js), a phone
// stands behind its corner, and an envelope leaning on the stand is picked up and opened.
import { forwardRef, useRef, useState } from 'react';
import { contact } from '../../data/contact';
import { profile } from '../../data/profile';
import { profiles } from '../../data/profiles';
import Letter from './Letter';
import PhoneStand from './PhoneStand';
import './contact.css';

const Contact = forwardRef(function Contact({ laptopSpot, laptopPlaced }, ref) {
  const envelopeSpot = useRef(null); // where the envelope leans on the stand
  const [open, setOpen] = useState(false); // the envelope
  return (
    <footer className="contact" ref={ref}>
      <div className="contact-table" />
      <div className="contact-text">
        <h2>{contact.title}</h2>
        <p>{contact.text}</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact-links">
          {profiles.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ))}
        </div>
      </div>
      <div ref={laptopSpot} className="contact-laptop">
        <PhoneStand lit={open} />
        <div ref={envelopeSpot} className="envelope-spot" />
      </div>
      <div className="contact-letter">
        <Letter placed={laptopPlaced} open={open} setOpen={setOpen} spot={envelopeSpot} />
        <p className="contact-powered">
          Powered by{' '}
          <a href="https://splitforms.com/?ref=ai-prompt" target="_blank" rel="noopener">
            splitforms
          </a>
        </p>
      </div>
    </footer>
  );
});

export default Contact;
