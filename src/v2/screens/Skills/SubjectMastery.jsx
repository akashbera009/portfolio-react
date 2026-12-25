// SubjectMastery — left list of subjects, right detail panel.
// Right pane content is intentionally minimal (subject items + a placeholder
// note) per PLAN_V2.md "decision 7: Skills 4c right pane content deferred".
// When the user defines what should live there, replace the .subject-detail
// inner block.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Subject_Mastery_Data } from '../../../shared/assets/Data/Subject_Mastery_Data';
import './subjectMastery.css';

const activeSubjects = Subject_Mastery_Data
  .filter((s) => s.isActive)
  .sort((a, b) => b.priorty - a.priorty);

function SubjectMastery() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = activeSubjects[activeIdx];

  return (
    <div className="subject-mastery">
      <ul className="subject-list" role="tablist">
        {activeSubjects.map((sub, i) => (
          <li key={sub.subCode}>
            <button
              type="button"
              role="tab"
              aria-selected={i === activeIdx}
              className={`subject-list-item ${i === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(i)}
            >
              <span className="subject-list-icon">
                <img src={sub.iconSource} alt="" loading="lazy" />
              </span>
              <span className="subject-list-text">
                <span className="subject-list-title">{sub.title}</span>
                <span className="subject-list-code">{sub.subCode.toUpperCase()}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="subject-detail">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.subCode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="subject-detail-inner"
          >
            <div className="subject-detail-header">
              <img
                src={active.iconSource}
                alt=""
                className="subject-detail-icon"
              />
              <div>
                <h4 className="subject-detail-title">{active.title}</h4>
                <span className="subject-detail-code">{active.subCode.toUpperCase()}</span>
              </div>
            </div>

            <ul className="subject-detail-items">
              {active.items.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>

            {/* TODO(v2): replace once richer content is defined per subject. */}
            <p className="subject-detail-placeholder">
              Detailed write-up coming soon.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default SubjectMastery;
