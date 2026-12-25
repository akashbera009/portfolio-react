// Projects — Snuggly-style grid per PLAN_V2.md §5.
//
// • 6 cards visible by default on desktop, 4 on mobile (≤768px).
// • "View More" pill expands to show every active project.
// • Cards themselves are the new ProjectCard. No Modal wiring yet — the
//   detail modal is explicitly deferred; see TODO in ProjectCard.

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import ProjectCard from '../../components/Cards/ProjectCard';
import { Project_Data } from '../../../shared/assets/Data/Project_Data';

import './project.css';

const DESKTOP_LIMIT = 6;
const MOBILE_LIMIT = 4;

function Projects() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const activeProjects = Project_Data
    .filter((p) => p?.isActive)
    .sort((a, b) => (b.priorty || 0) - (a.priorty || 0));

  const limit = isMobile ? MOBILE_LIMIT : DESKTOP_LIMIT;
  const visible = expanded ? activeProjects : activeProjects.slice(0, limit);
  const canExpand = activeProjects.length > limit;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <div className="projects-page-wrapper">
      <motion.h2
        className="projects-section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Selected Works
      </motion.h2>

      <motion.div
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((proj, index) => (
            <motion.div
              key={proj.name || index}
              variants={itemVariants}
              layout
              className="projects-grid-item"
            >
              <ProjectCard proj={proj} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {canExpand && (
        <div className="projects-view-more-wrapper">
          <motion.button
            type="button"
            className="projects-view-more-btn"
            onClick={() => setExpanded((v) => !v)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {expanded ? 'Show Less' : `View More (${activeProjects.length - limit})`}
            <span className={`projects-view-more-arrow ${expanded ? 'expanded' : ''}`} aria-hidden="true">
              ↓
            </span>
          </motion.button>
        </div>
      )}
    </div>
  );
}

export default Projects;
