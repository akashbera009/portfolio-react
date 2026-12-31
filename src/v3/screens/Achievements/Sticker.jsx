// One sticker on the lid. When it is chosen its lower right corner peels off: the
// drawing is cut along a diagonal, and a second copy, shown as white paper, is
// folded over that line. The cut itself is in achievements.css.
import Drawing from './Drawing';

function Sticker({ item, picked, onPick, onPoint, onLeave }) {
  const [width, height] = item.size;
  const drawing = (
    <svg viewBox={`0 0 ${width * 10} ${height * 10}`}>
      <Drawing name={item.art} />
    </svg>
  );

  return (
    <button
      type="button"
      className={`sticker ${picked ? 'is-picked' : ''}`}
      aria-label={`${item.name}: ${item.result}`}
      aria-pressed={picked}
      style={{
        '--w': width,
        '--h': height,
        '--x': item.at[0],
        '--y': item.at[1],
        '--upright-x': item.upright[0],
        '--upright-y': item.upright[1],
        '--turn': `${item.turn}deg`,
        '--peel': item.peel,
      }}
      onClick={onPick}
      onPointerEnter={(event) => event.pointerType === 'mouse' && onPoint()}
      onPointerLeave={onLeave}
    >
      <span className="sticker-front" aria-hidden="true">
        <span>{drawing}</span>
      </span>
      <span className="sticker-fold" aria-hidden="true">
        <span>{drawing}</span>
      </span>
    </button>
  );
}

export default Sticker;
