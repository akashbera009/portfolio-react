// One Mac folder: a small window peeks out of it, with the name, a line and a tag
// under it, as in Finder.
import Picture from './Picture';

// Pressed into the front, like on the Mac's own folders. One per `picture` in moreWork.js.
const ICONS = {
  water: 'M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z',
  yuktiverse:
    'M12 6.5C9.5 4.5 6 4.5 3 5v14c3-.5 6.5-.5 9 1.5 2.5-2 6-2 9-1.5V5c-3-.5-6.5-.5-9 1.5zM12 6.5v14',
  meridian: 'M4 6l1.5 1.5L8 5M4 12.5L5.5 14 8 11.5M4 19l1.5 1.5L8 18M12 6.5h8M12 13h8M12 19.5h8',
  inventory: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
};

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
