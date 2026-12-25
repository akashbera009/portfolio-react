// Experience — vertical accordion cards per PLAN_V2.md §6.
//
// Each experience card is collapsed by default (title + company + duration).
// Clicking the header expands to reveal the description, optional projects
// list, and optional technologies. Accordion-style: opening one closes any
// other open card.
//
// Hackathon subsection uses the v1-ported HackathonCard for visual fidelity
// with v1 — grid of cards with gradient border, role badge, tech tags.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import HackathonCard from '../../components/Cards/HackathonCard';
import { experiences, hackathons } from '../../../shared/assets/Data/Experience_Data';

import './experience.css';

function ExperienceItem({ exp, index, isOpen, onToggle }) {
  // `exp.projects` and `exp.technologies` are optional fields. The Experience
  // data file doesn't have them yet — flagged for the user to enrich later.
  // TODO(v2): add `projects: [{name, work}]` and `technologies: [...]` per
  // entry in src/shared/assets/Data/Experience_Data.jsx for richer expanded
  // content.
  const hasProjects = exp.projects && exp.projects.length > 0;
  const hasTechs = exp.technologies && exp.technologies.length > 0;

  return (
    <motion.article
      layout
      className={`xp-card ${isOpen ? 'is-open' : ''}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
    >
      <button
        type="button"
        className="xp-card-header"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className="xp-card-header-text">
          <h3 className="xp-card-title">{exp.title}</h3>
          <p className="xp-card-company">{exp.company}</p>
        </div>
        <div className="xp-card-header-meta">
          <span className="xp-card-duration">{exp.duration}</span>
          <span className={`xp-card-chevron ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="body"
            className="xp-card-body-wrap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="xp-card-body">
              <p className="xp-card-description">{exp.description}</p>

              {hasProjects && (
                <div className="xp-card-projects">
                  <h4 className="xp-card-subheading">Projects</h4>
                  <ul>
                    {exp.projects.map((proj, i) => (
                      <li key={i}>
                        <strong>{proj.name}</strong>
                        {proj.work && <span> — {proj.work}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {hasTechs && (
                <div className="xp-card-techs">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="xp-card-tech-pill">{tech}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

function Experience() {
  const [openIdx, setOpenIdx] = useState(null);

  const activeExperiences = experiences
    .filter((e) => e.isActive)
    .sort((a, b) => (b.priorty || 0) - (a.priorty || 0));

  const activeHackathons = (hackathons || [])
    .filter((h) => h.isActive)
    .sort((a, b) => (b.priorty || 0) - (a.priorty || 0));

  return (
    <div className="experience-section-v2">
      <div className="experience-container-v2">
        <motion.h2
          className="experience-title-v2"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Professional Journey
        </motion.h2>

        <div className="experience-list-v2">
          {activeExperiences.map((exp, i) => (
            <ExperienceItem
              key={exp.title}
              exp={exp}
              index={i}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>

        {activeHackathons.length > 0 && (
          <div className="hackathons-wrapper-v2">
            <motion.h3
              className="hackathons-subtitle-v2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Hackathons & Achievements
            </motion.h3>
            <div className="hackathon-grid-v2">
              {activeHackathons.map((hack, i) => (
                <HackathonCard key={hack.title || i} item={hack} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Experience;
