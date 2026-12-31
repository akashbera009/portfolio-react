// The Mac window that grows out of a folder. MoreWork.jsx opens, moves and closes it.
import { forwardRef } from 'react';
import { track } from '../../analytics/track';
import Picture from './Picture';

const Page = forwardRef(function Page({ project, onClose, onClosed }, ref) {
  return (
    <dialog
      ref={ref}
      className="page"
      aria-labelledby="page-title"
      onCancel={(event) => {
        event.preventDefault(); // Esc plays the closing animation instead
        onClose();
      }}
      onClose={onClosed}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="page-window">
        <div className="page-bar">
          <span className="window-dots">
            <button type="button" className="page-close" aria-label="Close" onClick={onClose}>
              <svg viewBox="0 0 8 8" aria-hidden="true">
                <path d="M1 1l6 6M7 1L1 7" />
              </svg>
            </button>
            <i />
            <i />
          </span>
          <span className="page-bar-name" aria-hidden="true">
            {project?.name}
          </span>
        </div>
        {project && (
          <>
            <div className="page-content">
              <h3 id="page-title">{project.name}</h3>
              <p className="page-role">{project.role}</p>
              <Picture name={project.picture} />
              <div className="page-columns">
                <div>
                  <h4>What it does</h4>
                  <ul>
                    {project.does.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>The hard part</h4>
                  <p>{project.hardPart}</p>
                </div>
              </div>
              <p className="page-tools">{project.tools}</p>
            </div>
            <div className="page-links">
              {project.links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track('project_link', { item: project.name, place: label })}
                >
                  {label}
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
});

export default Page;
