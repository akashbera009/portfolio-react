// The keyboard: rows of [label, width]. A plain string is a key of width 1.
const letters = (text) => [...text];

const ROWS = [
  [['esc', 1.5], ...Array.from({ length: 12 }, (_, i) => `F${i + 1}`), ''],
  [...letters('`1234567890-='), ['delete', 1.5]],
  [['tab', 1.5], ...letters('QWERTYUIOP[]\\')],
  [['caps', 1.75], ...letters("ASDFGHJKL;'"), ['return', 1.75]],
  [['shift', 2.25], ...letters('ZXCVBNM,./'), ['shift', 2.25]],
  ['fn', 'ctrl', 'opt', ['cmd', 1.25], ['', 5], ['cmd', 1.25], 'opt'],
];
const ARROWS = ['up', 'left', 'down', 'right'];

const Keyboard = () => (
  <div className="keys">
    {ROWS.map((row, i) => (
      <div key={i} className="key-row">
        {row.map((key, j) => {
          const [label, width] = Array.isArray(key) ? key : [key, 1];
          return (
            <i key={j} className={label.length > 1 ? 'key-word' : undefined} style={{ flexGrow: width }}>
              {label}
            </i>
          );
        })}
        {i === ROWS.length - 1 && (
          <div className="key-arrows">
            {ARROWS.map((name) => (
              <i key={name} className={`key-${name}`} />
            ))}
          </div>
        )}
      </div>
    ))}
  </div>
);

export default Keyboard;
