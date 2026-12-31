// Achievements — v2 layout per PLAN_V2.md §7.
//
// 2-col split:
//   LEFT  → section heading + filter pills (visual only) + list of 4 works
//   RIGHT → 2-col cards grid (1-col mobile) showing certifications/notable works
//
// Data lives in src/v2/assets/Data/Achievement_Data_V2.jsx so v1's
// Achievement_Data is untouched.

import React from 'react';
import { motion } from 'framer-motion';

import { pills, works, cards } from '../../assets/Data/Achievement_Data_V2';

import './achievements.css';

function Achievements() {
  return (
    <div className="achievements-v2">
      <div className="achievements-v2-grid">
        {/* ===== LEFT ===== */}
        <aside className="achievements-v2-left">
          <motion.h2
            className="achievements-v2-title"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Milestones
          </motion.h2>

          <div className="achievements-v2-pills" role="list" aria-label="Achievement categories">
            {pills.map((pill, i) => (
              <span
                key={pill}
                role="listitem"
                className={`achievement-pill ${i === 0 ? 'is-active' : ''}`}
              >
                {pill}
              </span>
            ))}
          </div>

          <ul className="achievement-works-list">
            {works.map((work, i) => (
              <motion.li
                key={i}
                className="achievement-work-item"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
              >
                <span className="achievement-work-icon" aria-hidden="true">{work.icon}</span>
                <div className="achievement-work-text">
                  <span className="achievement-work-title">{work.title}</span>
                  {work.date && (
                    <span className="achievement-work-date">{work.date}</span>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </aside>

        {/* ===== RIGHT ===== */}
        <div className="achievements-v2-cards" role="list">
          {cards.map((card, i) => (
            <motion.article
              key={i}
              role="listitem"
              className="achievement-card"
              style={{ '--achievement-accent': card.accentColor || '#4493f8' }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <div className="achievement-card-top">
                <span className="achievement-card-icon" aria-hidden="true">{card.icon}</span>
                {card.badge && (
                  <span className="achievement-card-badge">{card.badge}</span>
                )}
              </div>
              <h3 className="achievement-card-title">{card.title}</h3>
              {card.description && (
                <p className="achievement-card-description">{card.description}</p>
              )}
              {card.link && (
                <a
                  href={card.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="achievement-card-link"
                >
                  Open ↗
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Achievements;
