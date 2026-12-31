// Skills — three subsections per PLAN_V2.md:
//   4a. Technical Mastery — v1 Technical_Domain_Card port
//   4b. Powered By — microchip ChipBoard with tool/language pulses
//   4c. Subject Mastery — left list / right detail split
//
// "How I Build" traits intentionally removed here (still rendered in About
// per decision #3 in the plan).

import React, { useContext } from 'react';
import './skills.css';
import { ThemeContext } from '../../assets/ThemeContext';
import { motion } from 'framer-motion';

import { Technical_Domain_Data } from '../../../shared/assets/Data/Technical_Domain_Data';

import Technical_Domain_Card from '../../components/Cards/Technical_Domain_Card';
import ChipBoard from '../../components/Chip/ChipBoard';
import SubjectMastery from './SubjectMastery';

function Skills() {
  const { activeTheme } = useContext(ThemeContext);

  const style = {
    '--accent-glow': activeTheme.primary,
    '--text-primary': activeTheme.textPrimary,
    '--text-secondary': activeTheme.textSecondary,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
  };

  const masteryItems = Technical_Domain_Data
    .filter((d) => d.isActive)
    .sort((a, b) => b.priorty - a.priorty);

  return (
    <div className="skills-page-wrapper" style={style}>
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="skills-main-title">Technical Proficiency</h2>
        <p className="skills-subtitle">
          A blend of technical mastery and human-centric problem solving.
        </p>
      </motion.div>

      <div className="skills-layout">
        {/* 4a — Technical Mastery */}
        <motion.section
          className="mastery-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 variants={itemVariants} className="section-label">
            Technical Mastery
          </motion.h3>
          <div className="mastery-grid">
            {masteryItems.map((domain, i) => (
              <motion.div key={domain.heading || i} variants={itemVariants}>
                <Technical_Domain_Card item={domain} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 4b — Powered By (microchip) */}
        <motion.section
          className="powered-by-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 variants={itemVariants} className="section-label">
            Powered By
          </motion.h3>
          <motion.div variants={itemVariants}>
            <ChipBoard />
          </motion.div>
        </motion.section>

        {/* 4c — Subject Mastery */}
        <motion.section
          className="subject-mastery-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 variants={itemVariants} className="section-label">
            Subject Mastery
          </motion.h3>
          <motion.div variants={itemVariants}>
            <SubjectMastery />
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}

export default Skills;
