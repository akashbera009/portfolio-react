// HackathonCard — v2 port of v1's hackathon card markup + styling. Used in
// the Experience section's "Hackathons" subsection per PLAN_V2.md §6.

import React from 'react';
import './hackathonCard.css';

function HackathonCard({ item }) {
  return (
    <article className="hackathon-card-v2">
      <h4 className="hackathon-card-title">{item.title}</h4>
      <p className="hackathon-card-date">{item.date}</p>
      {item.role && <p className="hackathon-card-role">{item.role}</p>}
      <div className="hackathon-card-description">{item.description}</div>
      {item.techs?.length > 0 && (
        <div className="hackathon-card-techs">
          {item.techs.map((tech, i) => (
            <span key={i} className="hackathon-card-tech-tag">{tech}</span>
          ))}
        </div>
      )}
      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="hackathon-card-link"
        >
          View Project
        </a>
      )}
    </article>
  );
}

export default HackathonCard;
