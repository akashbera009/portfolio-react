import Picture from './Picture';

// state: '' closed, 'open' flap tipped, 'out' flap tipped and the sheet is gone
function Folder({ project, state, onOpen }) {
  const { name, text, stamp, picture } = project;
  return (
    <button
      type="button"
      className={`folder ${state && 'is-open'} ${state === 'out' ? 'is-out' : ''}`}
      aria-haspopup="dialog"
      aria-label={`${name}. ${text} Open`}
      onClick={(event) => onOpen(event.currentTarget)}
    >
      <span className="folder-back" />
      <span className="folder-sheet is-behind" />
      <span className="folder-sheet is-page">
        <Picture name={picture} />
      </span>
      <span className="folder-front">
        <span className="folder-name">{name}</span>
        <span className="folder-text">{text}</span>
        <span className="folder-stamp">{stamp}</span>
      </span>
    </button>
  );
}

export default Folder;
