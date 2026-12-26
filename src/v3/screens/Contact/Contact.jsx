import { forwardRef } from 'react';
import { contact } from '../../data/contact';
import { profile } from '../../data/profile';
import { profiles } from '../../data/profiles';
import Letter from './Letter';
import './contact.css';

const Contact = forwardRef(function Contact(_props, ref) {
  return (
    <footer className="contact" ref={ref}>
      <div>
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
      <div className="contact-letter">
        <Letter />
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
