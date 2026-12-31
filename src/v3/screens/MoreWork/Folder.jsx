// One Mac folder: a small window peeks out of it, with the name, a line and a tag
// under it, as in Finder.
import Picture from './Picture';
import { ICONS } from './icons';

// state: '' closed, 'open' front tipped, 'out' front tipped and the window is gone
function Folder({ project, state, onOpen }) {
  const { name, text, tag, picture } = project;
  return (
    <button
      type="button"
      className={`folder ${state && 'is-open'} ${state === 'out' ? 'is-out' : ''}`}
      aria-haspopup="dialog"
      aria-label={`${name}. ${text} ${tag}. Open`}
      onClick={(event) => onOpen(event.currentTarget)}
    >
      <span className="folder-icon">
        <span className="folder-back" />
        <span className="folder-window">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <Picture name={picture} />
        </span>
        <span className="folder-front">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={ICONS[picture]} />
          </svg>
        </span>
      </span>
      <span className="folder-name">{name}</span>
      <span className="folder-text">{text}</span>
      <span className={`folder-tag is-${tag.toLowerCase().replace(' ', '-')}`}>{tag}</span>
    </button>
  );
}

export default Folder;
