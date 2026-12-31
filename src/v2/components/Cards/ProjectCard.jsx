// ProjectCard — Snuggly-style card per PLAN_V2.md §5.
//
// Layout:
//   ┌─────────────────────┐
//   │ [project image]     │
//   ├─────────────────────┤
//   │ [pill] [pill]       │  ← derived from techStack (first 2) unless
//   │                     │     the data has an explicit `categories` field
//   │ Project Name        │  ← large, brand-colored via accentColor
//   │                     │
//   │ Short description.  │
//   │                     │
//   │ Timeline: X    [View Project →]
//   └─────────────────────┘
//
// Card has a light cream background (intentional contrast on the dark site
// per the plan). View Project button currently opens `liveDemo` in a new tab
// when available; the dedicated detail modal is explicitly deferred per
// PLAN_V2.md (search "TODO(v2): detail modal").

import React from 'react';
import './ProjectCard.css';

const DEFAULT_ACCENT_COLORS = ['#ef6c5b', '#5b6dee', '#6a3aa8', '#1aa39c'];

function ProjectCard({ proj, index = 0 }) {
  const accent = proj.accentColor || DEFAULT_ACCENT_COLORS[index % DEFAULT_ACCENT_COLORS.length];
  const image = proj.images?.[0] || proj.logo;
  const categories = proj.categories || (proj.techStack || []).slice(0, 2);
  const timeline = proj.timeline; // optional; data may not have it yet
  const detailHref = proj.liveDemo || proj.githubLink;

  // TODO(v2): replace with a detail modal. For now we open the live demo
  // (or GitHub link as fallback) in a new tab so the button is useful.
  const handleViewProject = () => {
    if (detailHref) {
      window.open(detailHref, '_blank', 'noopener,noreferrer');
    }
  };

  const style = { '--project-accent': accent };

  return (
    <article className="project-card" style={style}>
      <div className="project-card-image">
        {image ? (
          <img src={image} alt={proj.name} loading="lazy" />
        ) : (
          <div className="project-card-image-fallback" aria-hidden="true" />
        )}
      </div>

      <div className="project-card-body">
        {categories.length > 0 && (
          <div className="project-card-pills">
            {categories.map((cat, i) => (
              <span key={i} className="project-card-pill">{cat}</span>
            ))}
          </div>
        )}

        <h3 className="project-card-name">{proj.name}</h3>

        {proj.description && (
          <p className="project-card-description">{proj.description}</p>
        )}

        <div className="project-card-footer">
          {timeline ? (
            <span className="project-card-timeline">
              <strong>Timeline:</strong> {timeline}
            </span>
          ) : (
            <span className="project-card-timeline project-card-timeline-empty" />
          )}

          <button
            type="button"
            className="project-card-cta"
            onClick={handleViewProject}
            disabled={!detailHref}
          >
            View Project
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
