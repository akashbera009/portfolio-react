import { forwardRef } from 'react';
import { profile } from '../../data/profile';
import { profiles } from '../../data/profiles';
import './contact.css';

const Contact = forwardRef(function Contact(_props, ref) {
  return (
    <footer className="contact" ref={ref}>
      <h2>Have something to build?</h2>
      <p>
        Write to <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <div className="contact-links">
        {profiles.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
});

export default Contact;
